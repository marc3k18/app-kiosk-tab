// Microphone to 16 kHz, 16-bit mono PCM for the Assist pipeline of Home Assistant (voice.js).
// Runs in the audio thread (AudioWorklet): averages the input samples down to 16 kHz and posts 80 ms chunks.
/* global AudioWorkletProcessor, registerProcessor, sampleRate */
class MicroPcm extends AudioWorkletProcessor {
  constructor(options) {
    super();
    this.ratio = sampleRate / 16000; // 3 at 48 kHz
    // The tablet microphone is quiet: a fixed gain (voix.gain in local.js, softly limited below) makes far speech
    // easier to transcribe.
    this.gain = (options && options.processorOptions && options.processorOptions.gain) || 4;
    this.pos = 0; this.sum = 0; this.n = 0;
    this.buf = new Int16Array(1280); this.k = 0;
  }
  process(inputs) {
    var ch = inputs[0] && inputs[0][0], i, v;
    if (!ch) { return true; }
    for (i = 0; i < ch.length; i++) {
      this.sum += ch[i]; this.n++; this.pos += 1;
      if (this.pos >= this.ratio) {
        this.pos -= this.ratio;
        v = this.sum / this.n * this.gain; this.sum = 0; this.n = 0;
        v = Math.tanh(v); // soft limit: loud speech near the tablet is not clipped hard
        this.buf[this.k++] = v < 0 ? v * 0x8000 : v * 0x7fff;
        if (this.k === this.buf.length) {
          this.port.postMessage(this.buf.buffer, [this.buf.buffer]);
          this.buf = new Int16Array(1280); this.k = 0;
        }
      }
    }
    return true;
  }
}
registerProcessor('micro-pcm', MicroPcm);
