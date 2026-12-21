/* ==========================================================================
   Blooming With Love — music.js
   Background music: starts when the garden present appears (after the candles
   are blown) and can be paused / resumed from the button in the top corner.
   Replace assets/music/background.mp3 to change the track — no code changes.
   ========================================================================== */

(function () {
  "use strict";

  var BWL = (window.BWL = window.BWL || {});

  var TARGET_VOLUME = 0.5;
  var FADE_IN_MS = 1800;
  var RESUME_FADE_MS = 700;
  var FADE_STEP_MS = 40;

  var audio = null;
  var toggle = null;
  var started = false;
  var fadeTimer = null;

  function setButtonState(playing) {
    if (!toggle) return;
    toggle.hidden = false;
    toggle.classList.toggle("is-playing", playing);
    toggle.setAttribute("aria-pressed", playing ? "true" : "false");
    toggle.setAttribute(
      "aria-label",
      playing ? "Pause background music" : "Play background music"
    );
  }

  function stopFade() {
    if (fadeTimer) {
      window.clearInterval(fadeTimer);
      fadeTimer = null;
    }
  }

  /** Ease the volume towards a target so the music never starts with a jolt. */
  function fadeTo(target, duration) {
    stopFade();
    if (!audio) return;

    var from = audio.volume;
    var startedAt = Date.now();

    if (Math.abs(target - from) < 0.01) {
      audio.volume = target;
      return;
    }

    fadeTimer = window.setInterval(function () {
      var progress = Math.min(1, (Date.now() - startedAt) / duration);
      audio.volume = from + (target - from) * progress;
      if (progress >= 1) stopFade();
    }, FADE_STEP_MS);
  }

  function playMusic() {
    if (!audio) return;

    audio.muted = false;
    var playing = audio.play();

    if (playing && typeof playing.catch === "function") {
      playing.catch(function () {
        // Playback was blocked (or the file is missing). The toggle stays
        // visible in its paused state so Mom can start it with a tap.
        stopFade();
        audio.volume = TARGET_VOLUME;
        setButtonState(false);
      });
    }
  }

  function startMusic() {
    if (!audio || started) return;

    started = true;
    audio.volume = 0;
    setButtonState(true); // show the control straight away
    playMusic();
    fadeTo(TARGET_VOLUME, FADE_IN_MS);
  }

  function toggleMusic() {
    if (!audio) return;

    if (audio.paused) {
      if (!started) {
        started = true;
        audio.volume = 0;
      }
      playMusic();
      fadeTo(TARGET_VOLUME, RESUME_FADE_MS);
    } else {
      stopFade();
      audio.pause();
    }
  }

  function init() {
    audio = document.getElementById("bg-music");
    toggle = document.getElementById("music-toggle");
    if (!audio || !toggle) return;

    // Keep the button honest even if the browser pauses playback on its own.
    audio.addEventListener("play", function () {
      setButtonState(true);
    });
    audio.addEventListener("pause", function () {
      setButtonState(false);
    });
    audio.addEventListener("error", function () {
      toggle.hidden = true;
    });

    toggle.addEventListener("click", toggleMusic);

    // main.js fires this the moment the garden (and its wrapped present)
    // fades in after the birthday candles have been blown out.
    document.addEventListener("bwl:gardenrevealed", startMusic);

    BWL.music = {
      start: startMusic,
      toggle: toggleMusic,
      isPlaying: function () {
        return !!audio && !audio.paused;
      },
      audio: audio
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
