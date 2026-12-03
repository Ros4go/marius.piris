// Atelier TAPE DECK : fait tourner le moteur audio de la pédale (engine.wasm) dans le navigateur.
class TapeDeck extends AudioWorkletProcessor {
  constructor() {
    super();
    this.e = null; this.queue = []; this.n = 0; this.loop = null; this.lp = 0;
    this.scope = false; this.si = new Float32Array(512); this.so = new Float32Array(512); this.sp = 0;
    this.port.onmessage = ({data}) => {
      if (data.wasm) {
        WebAssembly.instantiate(data.wasm, {wasi_snapshot_preview1: {fd_close: () => 0, fd_seek: () => 0, fd_write: () => 0}})
          .then(({instance}) => {
            const e = instance.exports; e._initialize(); e.te_init(sampleRate);
            this.e = e; this.queue.forEach(b => this.msg(b)); this.queue = [];
            this.port.postMessage({t: 'ready'});
          })
          .catch(err => this.port.postMessage({t: 'error', msg: String(err)}));
      } else if ('loop' in data) { this.loop = data.loop; this.lp = 0;   // boucle de vraie guitare (ou null : l'entrée)
      } else if ('scope' in data) { this.scope = data.scope;
      } else if (data.bytes) {
        if (this.e) this.msg(data.bytes); else this.queue.push(data.bytes);
      }
    };
  }
  msg(bytes) {   // message JSON (déjà encodé en octets par la page)
    const e = this.e;
    new Uint8Array(e.memory.buffer, e.te_msgbuf(), bytes.length).set(bytes);
    if (e.te_message(bytes.length)) {
      const t = new Uint8Array(e.memory.buffer, e.te_msgbuf(), 200); let s = '';
      for (let i = 0; i < t.length && t[i]; i++) s += String.fromCharCode(t[i]);
      this.port.postMessage({t: 'error', raw: Array.from(t.slice(0, t.indexOf(0)))});
    }
  }
  process(inputs, outputs) {
    const e = this.e, out = outputs[0];
    if (!e) return true;
    const n = out[0].length, mem = e.memory.buffer, inp = inputs[0] && inputs[0][0];
    const buf = new Float32Array(mem, e.te_in(), n);
    if (this.loop) {
      const L = this.loop, m = L.length;
      for (let i = 0; i < n; i++) { buf[i] = L[this.lp]; if (++this.lp >= m) this.lp = 0; }
    } else if (inp) buf.set(inp); else buf.fill(0);
    e.te_process(n);
    out[0].set(new Float32Array(e.memory.buffer, e.te_outL(), n));
    if (out[1]) out[1].set(new Float32Array(e.memory.buffer, e.te_outR(), n));
    if (this.scope) {   // oscillo de la pochette : on garde les 512 derniers échantillons, envoyés ≈ 30 fois par seconde
      const d = new Float32Array(e.memory.buffer, e.te_in(), n), l = new Float32Array(e.memory.buffer, e.te_outL(), n);
      const r = new Float32Array(e.memory.buffer, e.te_outR(), n);
      for (let i = 0; i < n; i++) { this.si[this.sp] = d[i]; this.so[this.sp] = (l[i] + r[i]) * .5; this.sp = (this.sp + 1) & 511; }
      if (this.n % 12 === 0) {
        const a = new Float32Array(256), b = new Float32Array(256);
        for (let i = 0; i < 256; i++) { const k = (this.sp + 2 * i) & 511; a[i] = this.si[k]; b[i] = this.so[k]; }
        this.port.postMessage({t: 's', i: a, o: b}, [a.buffer, b.buffer]);
      }
    }
    if (++this.n % 24 === 0) {   // ≈ 15 fois par seconde : niveaux et note jouée (accordeur)
      const db = x => x > 1e-6 ? 20 * Math.log10(x) : -120;
      this.port.postMessage({t: 'm', i: db(e.te_level_in()), o: db(e.te_level_out()), hz: e.te_hz(), mem: e.te_mem()});
    }
    return true;
  }
}
registerProcessor('tapedeck', TapeDeck);
