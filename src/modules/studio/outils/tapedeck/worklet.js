// Atelier TAPE DECK : fait tourner le moteur audio de la pédale (engine.wasm) dans le navigateur.
class TapeDeck extends AudioWorkletProcessor {
  constructor() {
    super();
    this.e = null; this.queue = []; this.n = 0;
    this.port.onmessage = ({data}) => {
      if (data.wasm) {
        WebAssembly.instantiate(data.wasm, {wasi_snapshot_preview1: {fd_close: () => 0, fd_seek: () => 0, fd_write: () => 0}})
          .then(({instance}) => {
            const e = instance.exports; e._initialize(); e.te_init(sampleRate);
            this.e = e; this.queue.forEach(b => this.msg(b)); this.queue = [];
            this.port.postMessage({t: 'ready'});
          })
          .catch(err => this.port.postMessage({t: 'error', msg: String(err)}));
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
    if (inp) buf.set(inp); else buf.fill(0);
    e.te_process(n);
    out[0].set(new Float32Array(e.memory.buffer, e.te_outL(), n));
    if (out[1]) out[1].set(new Float32Array(e.memory.buffer, e.te_outR(), n));
    if (++this.n % 24 === 0) {   // ≈ 15 fois par seconde : niveaux et note jouée (accordeur)
      const db = x => x > 1e-6 ? 20 * Math.log10(x) : -120;
      this.port.postMessage({t: 'm', i: db(e.te_level_in()), o: db(e.te_level_out()), hz: e.te_hz(), mem: e.te_mem()});
    }
    return true;
  }
}
registerProcessor('tapedeck', TapeDeck);
