/* CappyQuietTimer – zasady budowania tamy. Bez ekranu i mikrofonu, więc łatwo je sprawdzić: node tools/test.js
   Czas płynie zawsze. Patyk odpływa dopiero po 2 s hałasu i wraca w ciszy. Tamy nie da się zniszczyć. */
(function (g) {
  const TR = { cicho: .24, szept: .42, grupy: .68 }, kl = (x, a, b) => Math.min(b, Math.max(a, x));
  class Tama {
    constructor({ minuty = 12, tryb = 'cicho', czulosc = 1 } = {}) { this.sek = minuty * 60; this.tryb = tryb; this.n = kl(Math.round(minuty * 2), 10, 44); this.prog = kl(TR[tryb] / czulosc, .08, .95); this.t = 0; this.nalezne = 0; this.zgub = 0; this.razem = 0; this.halas = 0; this.cisza = 0; this.spokoj = 0; this.slad = []; this.sekMax = 0; this.sekT = 0; this.sekZle = false; this.koniec = false; this.y = 0; }
    get patyki() { return this.nalezne - this.zgub; } get zostalo() { return Math.max(0, this.sek - this.t); } get u() { return kl(this.t / this.sek, 0, 1); }
    /* poziom 0–1; zwraca zdarzenia: patyk, odplywa, wraca, koniec */
    krok(dt, poziom = 0) {
      const w = [], d = Math.min(dt, .5); if (this.koniec) return w; this.t += dt; this.y += (poziom - this.y) * Math.min(1, d * 5); const zle = poziom > this.prog;
      if (zle) { this.halas = Math.max(0, this.halas) + d; this.cisza = 0; } else { this.halas = Math.max(0, this.halas - d * 1.5); this.cisza += d; this.spokoj += dt; }
      if (this.halas >= 2 + (this.seria ? 2.5 : 0)) { this.halas = 0; this.seria = true; if (this.gub()) w.push('odplywa'); } if (this.cisza > 1.5) this.seria = false;
      if (this.zgub && this.cisza >= 4) { this.cisza = 0; this.zgub--; w.push('wraca'); }
      const na = Math.min(this.n, Math.floor(this.t / this.sek * this.n + 1e-6)); while (this.nalezne < na) { this.nalezne++; w.push('patyk'); }
      this.sekMax = Math.max(this.sekMax, poziom); this.sekZle = this.sekZle || zle; this.sekT += dt; while (this.sekT >= 1) { this.slad.push([Math.round(this.sekMax * 100) / 100, this.sekZle ? 1 : 0]); this.sekT -= 1; if (this.sekT < 1) { this.sekMax = 0; this.sekZle = false; } }
      if (this.t >= this.sek) { while (this.zgub) { this.zgub--; w.push('wraca'); } this.koniec = true; w.push('koniec'); } return w;
    }
    /* najwyżej trzy patyki naraz na rzece i nigdy ostatni z tamy */
    gub() { if (this.zgub >= 3 || this.patyki < 1) return false; this.zgub++; this.razem++; this.cisza = 0; return true; }
    dodaj(min) { this.sek = Math.min(this.sek + min * 60, 90 * 60); }
  }
  /* w której minucie najczęściej robi się głośno; potrzeba co najmniej trzech lekcji */
  const minuta = l => { const M = {}; l.forEach(s => { const n = s.slad.length; if (n < 3) return; const k = s.minuty / n; for (let m = 0; m < s.minuty; m++) { const w = s.slad.filter((_, i) => i * k >= m && i * k < m + 1); if (!w.length) continue; M[m] = M[m] || { a: 0, n: 0 }; M[m].n++; if (w.some(q => q[1])) M[m].a++; } }); if (l.length < 3) return null; const q = Object.entries(M).filter(([, v]) => v.n >= 3).map(([m, v]) => [+m + 1, v.a / v.n]).sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]; return q && q[1] >= .5 ? q[0] : null; };
  /* ślad lekcji ściśnięty do najwyżej 60 słupków */
  const scisnij = (s, n = 60) => { if (s.length <= n) return s; const w = []; for (let i = 0; i < n; i++) { const a = s.slice(Math.floor(i * s.length / n), Math.floor((i + 1) * s.length / n)); w.push([Math.max(...a.map(q => q[0])), a.some(q => q[1]) ? 1 : 0]); } return w; };
  const csv = (l, nag) => '\ufeff' + [nag, ...l.map(s => [s.data, s.klasa, s.minuty, s.tryb, Math.round(s.spokoj / 6) / 10, Math.round(s.spokoj / s.minuty / .6)])].map(r => r.map(v => { let q = typeof v === 'number' ? String(v).replace('.', ',') : String(v); if (/^[=+\-@]/.test(q)) q = "'" + q; return /[;"\n]/.test(q) ? '"' + q.replace(/"/g, '""') + '"' : q; }).join(';')).join('\r\n');
  const Q = g.QTT = { Tama, TR, minuta, scisnij, csv }; if (typeof module !== 'undefined' && module.exports) module.exports = Q;
})(typeof window !== 'undefined' ? window : globalThis);
