/* =========================================================
   LingoStep — Multi-Language Speech Synthesis Engine
   ========================================================= */

window.LingoSpeech = (function () {
  let allVoices = [];

  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      allVoices = voices;
    }
  }

  if ("speechSynthesis" in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function findBestVoice(langCode) {
    if (!allVoices.length) loadVoices();
    if (!allVoices.length) return null;

    const target = String(langCode || "en-US");
    const targetLower = target.toLowerCase();
    const prefix = targetLower.split("-")[0];
    const qualityRe = /Google|Natural|Microsoft|Samantha|Aria|Zira|Anna|Helena|Amelie|Haruka|Kyoko/i;

    return (
      allVoices.find((v) => v.lang && v.lang.toLowerCase() === targetLower && qualityRe.test(v.name)) ||
      allVoices.find((v) => v.lang && v.lang.toLowerCase() === targetLower) ||
      allVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix) && qualityRe.test(v.name)) ||
      allVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
      null
    );
  }

  function speak(text, rate = 0.94, langCode = "en-US") {
    if (!text) return false;
    if (!("speechSynthesis" in window)) {
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langCode || "en-US";
      utter.rate = rate;
      utter.pitch = 1;
      const voice = findBestVoice(utter.lang);
      if (voice) {
        utter.voice = voice;
      }
      window.speechSynthesis.speak(utter);
      return true;
    } catch (err) {
      return false;
    }
  }

  function stop() {
    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  return { speak, stop };
})();
