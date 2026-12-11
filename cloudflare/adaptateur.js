/**
 * Adaptateur Request (Web) → (req, res) façon Node, pour servir le gestionnaire de server/server.js
 * depuis un Worker Cloudflare sans dupliquer la logique métier.
 *
 * - `req` : flux Readable (événements data / end / error / close, resume, destroy) avec method, url
 *   (chemin + requête), headers (noms en minuscules) et socket.remoteAddress (IP du client).
 * - `res` : EventEmitter avec statusCode, setHeader / getHeader / removeHeader / hasHeader, writeHead,
 *   write, end, headersSent, writableEnded.
 *
 * La Response est rendue dès que la réponse est complète (`end`) ou, pour un flux (SSE), dès la première
 * écriture : le corps devient alors un ReadableStream alimenté par les `write` suivants. Si le client
 * se déconnecte, `close` est émis sur req et res (comme la fermeture du socket sous Node).
 */
import { Readable } from 'node:stream';
import { EventEmitter } from 'node:events';
import { Buffer } from 'node:buffer';

// En-têtes propres à la connexion HTTP/1.1 : gérés par Cloudflare, jamais recopiés dans la Response.
const EN_TETES_CONNEXION = new Set(['connection', 'keep-alive', 'transfer-encoding', 'content-length', 'upgrade', 'proxy-connection']);
const SANS_CORPS = new Set([101, 204, 205, 304]);

function enOctets(morceau, encodage) {
  if (morceau == null) return null;
  if (typeof morceau === 'string') return Buffer.from(morceau, encodage || 'utf8');
  if (morceau instanceof Uint8Array) return morceau;
  if (morceau instanceof ArrayBuffer) return new Uint8Array(morceau);
  return Buffer.from(String(morceau), 'utf8');
}

/** Requête Node équivalente. `corps` : Uint8Array (vide pour GET/HEAD). */
export function creerRequeteNode({ method, url, headers, corps, ip }) {
  const req = new Readable({ read() {}, autoDestroy: false, emitClose: false });
  if (corps && corps.length) req.push(Buffer.from(corps.buffer, corps.byteOffset, corps.byteLength));
  req.push(null);
  req.method = method;
  req.url = url;
  req.headers = headers;
  req.httpVersion = '1.1';
  req.socket = { remoteAddress: ip || 'unknown' };
  req.connection = req.socket;
  return req;
}

class ReponseNode extends EventEmitter {
  constructor({ methode, rendre }) {
    super();
    this.statusCode = 200;
    this.statusMessage = '';
    this.headersSent = false;
    this.writableEnded = false;
    this.finished = false;
    this._entetes = new Map(); // nom en minuscules → [nom d'origine, valeur]
    this._morceaux = [];
    this._flux = null; // contrôleur du ReadableStream une fois le flux ouvert
    this._ferme = false;
    this._methode = methode;
    this._rendre = rendre;
  }

  setHeader(nom, valeur) {
    if (this.headersSent) throw Object.assign(new Error('Cannot set headers after they are sent to the client'), { code: 'ERR_HTTP_HEADERS_SENT' });
    this._entetes.set(String(nom).toLowerCase(), [String(nom), valeur]);
    return this;
  }

  getHeader(nom) {
    return this._entetes.get(String(nom).toLowerCase())?.[1];
  }

  getHeaders() {
    return Object.fromEntries([...this._entetes].map(([cle, [, valeur]]) => [cle, valeur]));
  }

  hasHeader(nom) {
    return this._entetes.has(String(nom).toLowerCase());
  }

  removeHeader(nom) {
    if (!this.headersSent) this._entetes.delete(String(nom).toLowerCase());
  }

  writeHead(statut, message, entetes) {
    if (this.headersSent) throw Object.assign(new Error('Cannot write headers after they are sent to the client'), { code: 'ERR_HTTP_HEADERS_SENT' });
    if (typeof message === 'string') this.statusMessage = message;
    else entetes = message;
    this.statusCode = statut;
    if (Array.isArray(entetes)) {
      for (let i = 0; i + 1 < entetes.length; i += 2) this.setHeader(entetes[i], entetes[i + 1]);
    } else if (entetes) {
      for (const [nom, valeur] of Object.entries(entetes)) this.setHeader(nom, valeur);
    }
    this.headersSent = true;
    return this;
  }

  flushHeaders() {
    this.headersSent = true;
  }

  _entetesWeb() {
    const h = new Headers();
    for (const [cle, [nom, valeur]] of this._entetes) {
      if (EN_TETES_CONNEXION.has(cle) || valeur === undefined) continue;
      if (Array.isArray(valeur)) for (const v of valeur) h.append(nom, String(v));
      else h.set(nom, String(valeur));
    }
    return h;
  }

  _sansCorps() {
    return this._methode === 'HEAD' || SANS_CORPS.has(this.statusCode);
  }

  write(morceau, encodage, rappel) {
    if (typeof encodage === 'function') [rappel, encodage] = [encodage, undefined];
    if (this.writableEnded || this._ferme) return false;
    this.headersSent = true;
    const octets = enOctets(morceau, encodage);
    if (!this._flux && !this._sansCorps()) {
      // Première écriture : la réponse part en flux (SSE ou envoi en plusieurs fois).
      const deja = this._morceaux.splice(0);
      const body = new ReadableStream({
        start: controleur => {
          this._flux = controleur;
          for (const m of deja) controleur.enqueue(m);
        },
        cancel: () => this._fermer()
      });
      this._rendre(new Response(body, { status: this.statusCode, statusText: this.statusMessage, headers: this._entetesWeb() }));
    }
    if (octets && octets.length && !this._sansCorps()) {
      if (this._flux) this._flux.enqueue(octets);
      else this._morceaux.push(octets);
    }
    if (rappel) queueMicrotask(rappel);
    return true;
  }

  end(morceau, encodage, rappel) {
    if (typeof morceau === 'function') [rappel, morceau] = [morceau, undefined];
    if (typeof encodage === 'function') [rappel, encodage] = [encodage, undefined];
    if (this.writableEnded) return this;
    this.headersSent = true;
    const octets = enOctets(morceau, encodage);
    this.writableEnded = true;
    this.finished = true;
    if (this._flux) {
      if (octets && octets.length && !this._ferme) this._flux.enqueue(octets);
      if (!this._ferme) {
        try {
          this._flux.close();
        } catch {
          /* flux déjà annulé par le client */
        }
      }
    } else {
      if (octets && octets.length) this._morceaux.push(octets);
      const corps = this._sansCorps() ? null : Buffer.concat(this._morceaux.splice(0));
      this._rendre(new Response(corps, { status: this.statusCode, statusText: this.statusMessage, headers: this._entetesWeb() }));
    }
    queueMicrotask(() => {
      this.emit('finish');
      this._fermer();
      if (rappel) rappel();
    });
    return this;
  }

  destroy() {
    if (!this.writableEnded) this.end();
    this._fermer();
  }

  _fermer() {
    if (this._ferme) return;
    this._ferme = true;
    this.emit('close');
    this.req?.emit('close');
  }
}

/**
 * Sert `request` (Web) avec `handler(req, res)` (Node) et rend la Response.
 * `ip` : IP du client (par défaut l'en-tête cf-connecting-ip posé par Cloudflare) ; elle remplace tout
 * X-Forwarded-For envoyé par le client, que server.js lit pour ses limites de débit.
 * `delaiMs` : sans début de réponse dans ce délai, 504 (garde-fou, jamais atteint en temps normal).
 */
export async function servir(handler, request, { ip, delaiMs = 60000 } = {}) {
  const url = new URL(request.url);
  const methode = request.method.toUpperCase();
  const headers = {};
  for (const [nom, valeur] of request.headers) headers[nom.toLowerCase()] = valeur;
  const ipClient = ip || headers['cf-connecting-ip'] || '';
  if (ipClient) headers['x-forwarded-for'] = ipClient;
  else delete headers['x-forwarded-for'];
  const corps = methode === 'GET' || methode === 'HEAD' ? new Uint8Array(0) : new Uint8Array(await request.arrayBuffer());

  return new Promise(resolve => {
    let rendue = false;
    let minuteur = null;
    const rendre = reponse => {
      if (rendue) return;
      rendue = true;
      if (minuteur) clearTimeout(minuteur);
      resolve(reponse);
    };
    const erreur = statut => {
      if (rendue) return;
      rendre(new Response(JSON.stringify({ error: statut === 504 ? 'Gateway Timeout' : 'Internal error' }), {
        status: statut,
        headers: { 'Content-Type': 'application/json; charset=utf-8' }
      }));
    };
    const req = creerRequeteNode({ method: methode, url: url.pathname + url.search, headers, corps, ip: ipClient });
    const res = new ReponseNode({ methode, rendre });
    res.req = req;
    minuteur = setTimeout(() => erreur(504), delaiMs);
    try {
      const retour = handler(req, res);
      if (retour && typeof retour.catch === 'function') {
        retour.catch(err => {
          console.error('[Cloudflare] Erreur du gestionnaire :', err);
          erreur(500);
        });
      }
    } catch (err) {
      console.error('[Cloudflare] Erreur du gestionnaire :', err);
      erreur(500);
    }
  });
}
