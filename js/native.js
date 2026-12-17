/* =====================================================================
   CẦU NỐI CHO BẢN APK (Capacitor) — chạy trên web thì file này không làm gì.
   WebView của Android không có giọng đọc (speechSynthesis) và không có nhận dạng
   giọng nói (SpeechRecognition). File này tạo lại hai API đó bằng plugin native,
   để phần còn lại của app chạy y như trên Chrome.
   ===================================================================== */
'use strict';

window.IS_NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());

if (window.IS_NATIVE) (() => {
  const P = window.Capacitor.Plugins;
  const TTS = P.TextToSpeech, SR = P.SpeechRecognition, APP = P.App;
  const define = (k, v) => Object.defineProperty(window, k, { value: v, configurable: true, writable: true });

  /* ---------- Giọng đọc ---------- */
  class Utter {
    constructor(text) {
      Object.assign(this, { text: text || '', lang: 'en-US', voice: null, rate: 1, pitch: 1, volume: 1, onend: null, onerror: null });
    }
  }
  let voices = [], run = 0;
  const synth = {
    speaking: false, paused: false, pending: false, onvoiceschanged: null,
    getVoices: () => voices,
    resume() {}, pause() {},
    cancel() { run++; this.speaking = false; TTS.stop().catch(() => {}); },
    speak(u) {
      if (!u.volume) { u.onend && u.onend(); return; }          // câu "mở khóa" của iPhone: bỏ qua
      const my = ++run; this.speaking = true;
      const opt = { text: u.text, lang: String(u.lang).replace('_', '-'), rate: u.rate, pitch: u.pitch, volume: u.volume };
      if (u.voice && u.voice.index >= 0) opt.voice = u.voice.index;
      TTS.speak(opt).then(
        () => { if (my === run) this.speaking = false; u.onend && u.onend(); },
        e => { if (my === run) this.speaking = false; console.warn('TTS:', e && e.message); u.onerror && u.onerror(e); }
      );
    }
  };
  define('SpeechSynthesisUtterance', Utter);
  define('speechSynthesis', synth);

  /* bộ đọc của máy khởi động chậm vài giây → thử lấy danh sách giọng nhiều lần */
  const loadNativeVoices = async left => {
    try {
      const r = await TTS.getSupportedVoices();
      const count = {};
      voices = (r.voices || []).map((v, index) => {
        count[v.lang] = (count[v.lang] || 0) + 1;
        return { index, lang: v.lang, localService: v.localService, voiceURI: v.voiceURI,
          name: `${v.name.trim()} ${count[v.lang]}${v.localService ? '' : ' (cần mạng)'}` };
      }).sort((a, b) => b.localService - a.localService);        // ưu tiên giọng chạy offline
    } catch (e) { voices = []; }
    if (voices.length) { synth.onvoiceschanged && synth.onvoiceschanged(); return; }
    if (left > 0) setTimeout(() => loadNativeVoices(left - 1), 800);
  };
  loadNativeVoices(15);

  /* ---------- Nhận dạng giọng nói ---------- */
  const ERR = [
    [/permission/i, 'not-allowed'], [/no match|no speech|didn't understand/i, 'no-speech'],
    [/network|server/i, 'network'], [/audio/i, 'audio-capture'], [/busy|client/i, 'start'],
    [/not available/i, 'service-not-allowed']
  ];
  const errCode = m => (ERR.find(([re]) => re.test(m)) || [0, 'no-speech'])[1];
  class Recognition {
    constructor() {
      Object.assign(this, { lang: 'en-US', interimResults: false, continuous: false, maxAlternatives: 5,
        onstart: null, onaudiostart: null, onresult: null, onerror: null, onend: null });
      this._ended = false; this._timer = 0;
    }
    _emit(name, ev) { const f = this['on' + name]; if (f) f(ev || {}); }
    _end(error) {
      if (this._ended) return;
      this._ended = true; clearTimeout(this._timer);
      if (error) this._emit('error', { error });
      this._emit('end');
    }
    async start() {
      try {
        let p = await SR.checkPermissions();
        if (p.speechRecognition !== 'granted') p = await SR.requestPermissions();
        if (p.speechRecognition !== 'granted') return this._end('not-allowed');
        if (this._ended) return;
        const job = SR.start({ language: this.lang, maxResults: this.maxAlternatives, partialResults: false, popup: false });
        this._emit('start');
        setTimeout(() => { if (!this._ended) this._emit('audiostart'); }, 450);
        const r = await job;
        if (this._ended) return;
        const m = (r && r.matches) || [];
        if (!m.length) return this._end('no-speech');
        const res = Object.assign(m.map(t => ({ transcript: t })), { isFinal: true });
        this._emit('result', { resultIndex: 0, results: [res] });
        this._end();
      } catch (e) { this._end(errCode(String((e && e.message) || e))); }
    }
    stop() {
      SR.stop().catch(() => {});
      clearTimeout(this._timer);
      this._timer = setTimeout(() => this._end(), 2500);          // phòng khi máy không trả kết quả
    }
    abort() { SR.stop().catch(() => {}); this._end('aborted'); }
  }
  define('SpeechRecognition', Recognition);
  define('webkitSpeechRecognition', Recognition);

  /* ---------- Nút Back của Android ---------- */
  APP.addListener('backButton', () => {
    if (typeof STACK !== 'undefined' && STACK.length > 1) back();
    else if (typeof me === 'function' && me() && STACK[0] && STACK[0].fn !== Levels) { STACK = []; go(Levels); }
    else APP.exitApp();
  });
  APP.addListener('pause', () => { if (typeof stopSpeak === 'function') stopSpeak(); });
})();
