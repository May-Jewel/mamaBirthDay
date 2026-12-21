/* ==========================================================================
   Blooming With Love — main.js
   Application entry point: shared state, navigation wiring and boot.
   ========================================================================== */

(function () {
  "use strict";

  var BWL = (window.BWL = window.BWL || {});

  BWL.state = {
    scene: "garden",
    openedFlowers: [],
    flowersComplete: false
  };

  var navButtons = [];
  var liveRegion = null;
  var gardenTimer = null;
  var introTimer = null;

  function announce(message) {
    if (!liveRegion) liveRegion = document.getElementById("live-region");
    if (liveRegion) liveRegion.textContent = message;
  }

  /**
   * The birthday cake is the very first thing Mom sees. She makes a wish and
   * blows out the candles; only then does the garden fade in beneath it.
   */
  function bindCakeIntro() {
    var intro = document.getElementById("intro-cake");
    var button = document.getElementById("intro-cake-blow");
    if (!intro || !button) return;

    var note = document.getElementById("intro-cake-note");
    var applause = document.getElementById("intro-applause");
    var main = document.getElementById("main");
    var nav = document.querySelector("[data-dev-only]");
    var reduced = BWL.motion && BWL.motion.reduced();
    var blown = false;

    function revealGarden() {
      if (intro.classList.contains("is-leaving")) return;

      // Let the garden behind the cake become interactive again.
      if (main) {
        main.removeAttribute("inert");
        main.removeAttribute("aria-hidden");
      }
      if (nav) {
        nav.removeAttribute("inert");
        nav.removeAttribute("aria-hidden");
      }

      // Move focus to the garden before the cake becomes hidden.
      var title = document.getElementById("garden-title");
      if (title) {
        title.setAttribute("tabindex", "-1");
        title.focus({ preventScroll: true });
      }

      intro.classList.add("is-leaving");
      intro.setAttribute("inert", "");
      intro.setAttribute("aria-hidden", "true");
      announce("Your garden is ready.");

      // The wrapped present is visible now, so the background music begins
      // (music.js listens for this and fades it in).
      document.dispatchEvent(new CustomEvent("bwl:gardenrevealed"));

      introTimer = window.setTimeout(function () {
        introTimer = null;
        intro.classList.add("is-gone");
      }, reduced ? 0 : 850);
    }

    function introDuration() {
      var duration = 2300;
      if (applause && isFinite(applause.duration) && applause.duration > 0.5) {
        duration = applause.duration * 1000;
      }
      // Keep it sane if the file is missing or unusually short/long.
      return Math.max(1200, Math.min(duration, 12000));
    }

    function playApplause() {
      if (!applause) return;
      try {
        applause.muted = false;
        applause.volume = 1;
        applause.currentTime = 0;
        var playing = applause.play();
        if (playing && typeof playing.catch === "function") {
          playing.catch(function () {
            // Missing file or blocked playback — the visual moment still plays.
          });
        }
      } catch (e) {
        // The visual moment still plays.
      }
    }

    function blowCandles() {
      if (blown) return;
      blown = true;

      // The whole candle-blowing moment lasts as long as the applause.
      var duration = introDuration();
      // The flames themselves bow out at a natural pace, capped so a long
      // applause track doesn't turn the blow into slow motion.
      var flame = Math.max(700, Math.min(Math.round(duration * 0.45), 1800));
      intro.style.setProperty("--blow-flame", flame + "ms");

      intro.classList.add("is-blowing");
      button.disabled = true;
      button.textContent = "Blowing…";
      announce("Blowing out the candles…");

      // The applause runs alongside the blow-out and ends as the garden appears.
      playApplause();

      window.setTimeout(function () {
        intro.classList.add("is-blown");
        if (note) note.textContent = "Your wish is on its way…";
        announce("Your wish is on its way.");
      }, reduced ? 100 : flame);

      if (reduced) {
        window.setTimeout(revealGarden, 900);
        return;
      }

      // Reveal the garden when the applause actually finishes. Fall back to a
      // timer if the sound is missing, blocked, or never loads.
      var revealTimer = window.setTimeout(revealGarden, duration + 400);
      if (applause) {
        applause.addEventListener("ended", function onEnded() {
          applause.removeEventListener("ended", onEnded);
          if (revealTimer) {
            window.clearTimeout(revealTimer);
            revealTimer = null;
          }
          revealGarden();
        });
      }
    }

    button.addEventListener("click", blowCandles);
  }

  /** Put the garden back to its closed-bouquet state (used on restart). */
  function resetGarden() {
    var scene = document.getElementById("scene-garden");
    if (!scene) return;

    if (gardenTimer) {
      window.clearTimeout(gardenTimer);
      gardenTimer = null;
    }

    scene.classList.add("no-motion");
    scene.classList.remove("is-opening");
    scene.removeAttribute("aria-busy");
    var button = scene.querySelector("[data-open-flowers]");
    if (button) button.disabled = false;
    // Force the closed state before transitions come back on.
    void scene.offsetWidth;
    scene.classList.remove("no-motion");
    announce("");
  }

  /**
   * Scene 1's bloom sequence. CSS does the animation; this only starts it,
   * blocks repeat clicks and hands over to Scene 2 when the bouquet is open.
   */
  function bindGardenOpening() {
    var scene = document.getElementById("scene-garden");
    if (!scene) return;

    var button = scene.querySelector("[data-open-flowers]");
    if (!button) return;

    button.addEventListener("click", function () {
      if (scene.classList.contains("is-opening")) return;

      scene.classList.add("is-opening");
      scene.setAttribute("aria-busy", "true");
      button.disabled = true;
      announce("Opening your present…");

      var wait = BWL.motion.reduced() ? 250 : 3400;
      gardenTimer = window.setTimeout(function () {
        gardenTimer = null;
        if (BWL.state.scene !== "garden") return;
        BWL.transitions.goTo("bouquet");
      }, wait);
    });

    // Put the garden back to sleep before it fades in again.
    document.addEventListener("bwl:scenebeforechange", function (event) {
      if (event.detail.to === "garden") resetGarden();
    });

    document.addEventListener("bwl:scenechange", function (event) {
      if (event.detail.to !== "garden") {
        announce("");
        if (gardenTimer) {
          window.clearTimeout(gardenTimer);
          gardenTimer = null;
        }
      }
    });
  }

  /**
   * The film is a second present. It stays wrapped until every flower note has
   * been read, then opens with the same gift-box animation and hands over to
   * the memory film.
   */
  function bindFilmPresent() {
    var cta = document.getElementById("film-present-cta");
    var button = document.getElementById("film-present-open");
    var note = document.getElementById("film-present-note");
    var overlay = document.getElementById("film-present");
    var status = document.getElementById("film-present-status");
    var overlayTitle = document.getElementById("film-present-title");
    var main = document.getElementById("main");
    var nav = document.querySelector("[data-dev-only]");
    if (!cta || !button || !overlay) return;

    var reduced = BWL.motion && BWL.motion.reduced();
    var opening = false;
    var total = BWL.flowers && BWL.flowers.data ? BWL.flowers.data.length : 12;

    function refresh() {
      var opened = BWL.flowers && BWL.flowers.opened ? BWL.flowers.opened.length : 0;
      var ready = opened >= total;

      button.disabled = !ready || opening;
      cta.classList.toggle("is-ready", ready);

      if (!note) return;
      if (ready) {
        note.textContent = "Every note is open. Tap the little present to unwrap your film.";
      } else {
        var left = total - opened;
        note.textContent =
          opened + " of " + total + " notes opened. Open " + left +
          " more to unwrap the film present.";
      }
    }

    function openPresent() {
      if (opening || button.disabled) return;

      opening = true;
      button.disabled = true;
      cta.setAttribute("aria-busy", "true");

      overlay.removeAttribute("inert");
      overlay.removeAttribute("aria-hidden");
      overlay.classList.add("is-open");
      if (status) status.textContent = "Unwrapping…";

      // Keep the bouquet quiet while the present is the only thing on screen.
      if (main) main.setAttribute("inert", "");
      if (nav) nav.setAttribute("inert", "");
      announce("Opening the film present…");

      window.setTimeout(function () {
        if (overlayTitle) overlayTitle.focus({ preventScroll: true });
        overlay.classList.add("is-opening");
        if (status) status.textContent = "A memory film, just for you.";
        announce("A memory film, just for you.");
      }, reduced ? 0 : 220);

      window.setTimeout(function () {
        overlay.classList.add("is-leaving");
        overlay.classList.remove("is-opening");
        if (main) main.removeAttribute("inert");
        if (nav) nav.removeAttribute("inert");
        cta.removeAttribute("aria-busy");

        BWL.transitions.goTo("memories");

        window.setTimeout(function () {
          overlay.classList.remove("is-open", "is-leaving");
          overlay.setAttribute("aria-hidden", "true");
          overlay.setAttribute("inert", "");
          opening = false;
          refresh();
        }, reduced ? 0 : 650);
      }, reduced ? 350 : 2700);
    }

    button.addEventListener("click", openPresent);
    document.addEventListener("bwl:flowersprogress", refresh);
    refresh();
  }

  function isDevNav(trigger) {
    return trigger.hasAttribute("data-dev-nav-button");
  }

  function updateNav(name) {
    navButtons.forEach(function (button) {
      if (button.getAttribute("data-goto") === name) {
        button.setAttribute("aria-current", "true");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  }

  /** Any element with data-goto="sceneName" moves the experience forward. */
  function bindSceneLinks() {
    document.addEventListener("click", function (event) {
      var target = event.target;
      if (!(target instanceof Element)) return;

      var trigger = target.closest("[data-goto]");
      if (!trigger) return;

      var name = trigger.getAttribute("data-goto");
      if (!name) return;

      event.preventDefault();
      BWL.transitions.goTo(name, { focus: !isDevNav(trigger) });
    });
  }

  function bindNav() {
    navButtons = Array.prototype.slice.call(
      document.querySelectorAll("[data-dev-only] [data-goto]")
    );
    updateNav(BWL.state.scene);

    document.addEventListener("bwl:scenechange", function (event) {
      updateNav(event.detail.to);
    });
  }

  function init() {
    bindSceneLinks();
    bindNav();
    bindGardenOpening();
    bindCakeIntro();
    bindFilmPresent();
    BWL.transitions.init();
    updateNav(BWL.state.scene);
    document.dispatchEvent(new CustomEvent("bwl:ready"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
