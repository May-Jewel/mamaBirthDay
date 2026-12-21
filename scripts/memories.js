/* ==========================================================================
   Blooming With Love — memories.js
   Scene 3: memory film slideshow. Placeholder frames live in assets/photos/.
   Replace src/caption/part values with real memories — never invent them.
   ========================================================================== */

(function () {
  "use strict";

  var BWL = (window.BWL = window.BWL || {});

  var slides = [
    {
      src: "assets/photos/memory-1.jpg",
      ratio: 1921 / 2560,
      alt: "Placeholder photo frame 1",
      part: "The beginning",
      caption: "JC သွားတုန်းက"
    },
    {
      src: "assets/photos/memory-2.jpg",
      ratio: 1706 / 2560,
      alt: "Placeholder photo frame 2",
      part: "Childhood",
      caption: "မေမေ အမြဲလှနေပြီး ပျော်နေရင်ကောင်းမှာပဲ။"
    },
    {
      src: "assets/photos/memory-3.jpg",
      ratio: 2560 / 1706,
      alt: "Placeholder photo frame 3",
      part: "Growing up",
      caption: "ဘာမှမဖြစ်ခင်တုန်းက(ညီမလေးမွေးနေ့မတိုင်ခင်က)"
    },
    {
      src: "assets/photos/memory-4.jpg",
      ratio: 1920 / 2560,
      alt: "Placeholder photo frame 4",
      part: "Everyday moments",
      caption: "မေမေလှလှ နှပျိုနေတာပဲ။ အဲ့ပန်းရောင်အင်္ကျီလေးနဲ့ အရမ်းလိုက်တယ်။"
    },
    {
      src: "assets/photos/memory-5.jpg",
      ratio: 1920 / 2560,
      alt: "Placeholder photo frame 5",
      part: "Recent memories",
      caption: "ဟဲဟဲ နှစ်ယောက်လုံး uni စတက်တဲ့နေ့က"
    },
    {
      src: "assets/photos/memory-6.jpg",
      ratio: 2560 / 1921,
      alt: "Placeholder photo frame 6",
      part: "Always",
      caption: "မိသားစုလေးယောက်လုံး အမြဲတူတူ ပျော်ပျော်နေနိုင်ရင် ကောင်းမယ်။"
    }
  ];

  var index = 0;
  var timer = null;
  var playing = false;
  var activeImg = "a";
  var ui = {};

  function byId(id) { return document.getElementById(id); }

  function setFrameRatio(ratio) {
    if (!ui.photoWrap || !isFinite(ratio) || ratio <= 0) return;
    ui.photoWrap.style.setProperty("--film-ratio", String(ratio));
  }

  function prefersReduced() {
    return BWL.motion && BWL.motion.reduced && BWL.motion.reduced();
  }

  function current() { return slides[index]; }

  function announce(msg) {
    // reuse the global live region if present
    var live = document.getElementById("live-region");
    if (live) live.textContent = msg;
  }

  function setPlayUi() {
    if (!ui.play) return;
    ui.play.textContent = playing ? "Pause film" : "Play film";
    ui.play.setAttribute("aria-pressed", playing ? "true" : "false");
  }

  function stop() {
    playing = false;
    if (timer) { window.clearInterval(timer); timer = null; }
    setPlayUi();
  }

  function start() {
    if (prefersReduced()) return; // no auto-advance for reduced motion
    playing = true;
    setPlayUi();
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(function () {
      go(index + 1, { user: false });
    }, 4200);
  }

  function togglePlay() {
    if (playing) { stop(); announce("Memory film paused."); }
    else { start(); announce("Memory film playing."); }
  }

  function renderDots() {
    if (!ui.dots) return;
    ui.dots.innerHTML = "";
    for (var i = 0; i < slides.length; i++) {
      (function (i2) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "film__dot";
        b.setAttribute("aria-label", "Go to memory " + (i2 + 1));
        if (i2 === index) b.setAttribute("aria-current", "true");
        b.addEventListener("click", function () { go(i2, { user: true }); });
        ui.dots.appendChild(b);
      })(i);
    }
  }

  function updateDots() {
    if (!ui.dots) return;
    var dots = ui.dots.querySelectorAll(".film__dot");
    for (var i = 0; i < dots.length; i++) {
      if (i === index) dots[i].setAttribute("aria-current", "true");
      else dots[i].removeAttribute("aria-current");
    }
  }

  function show(indexToShow, options) {
    options = options || {};
    var s = slides[indexToShow];
    if (!s) return;

    var incoming = activeImg === "a" ? ui.photoB : ui.photoA;
    var outgoing = activeImg === "a" ? ui.photoA : ui.photoB;

    // Swap image
    if (incoming) {
      incoming.src = s.src;
      incoming.alt = s.alt || "";
      // when loaded (or cached), make it active
      var activate = function () {
        // Size this frame to the incoming photo's own shape, so portrait and
        // landscape memories are never cropped into one fixed rectangle.
        if (incoming.naturalWidth && incoming.naturalHeight) {
          setFrameRatio(incoming.naturalWidth / incoming.naturalHeight);
        }
        incoming.classList.add("is-active");
        if (outgoing) outgoing.classList.remove("is-active");
        activeImg = activeImg === "a" ? "b" : "a";
      };
      if (incoming.complete && incoming.naturalWidth > 0) {
        activate();
      } else {
        incoming.addEventListener("load", activate, { once: true });
        incoming.addEventListener("error", activate, { once: true });
      }
    }

    if (ui.part) ui.part.textContent = s.part || "";
    if (ui.caption) {
      ui.caption.classList.add("is-changing");
      window.setTimeout(function () {
        ui.caption.textContent = s.caption || "";
        ui.caption.classList.remove("is-changing");
      }, prefersReduced() ? 0 : 120);
    }
    if (ui.index) ui.index.textContent = String(indexToShow + 1);
    if (ui.total) ui.total.textContent = String(slides.length);
    updateDots();
  }

  function go(next, options) {
    options = options || {};
    var total = slides.length;
    if (total === 0) return;
    index = (next % total + total) % total;
    show(index, options);
    if (options.user && playing) {
      // keep playing but restart timer so it doesn't jump immediately
      start();
    }
  }

  function next() { go(index + 1, { user: true }); }
  function prev() { go(index - 1, { user: true }); }

  function bind() {
    ui.photoA = byId("film-photo-a");
    ui.photoB = byId("film-photo-b");
    ui.part = byId("film-part");
    ui.caption = byId("film-caption");
    ui.index = byId("film-index");
    ui.total = byId("film-total");
    ui.prev = byId("film-prev");
    ui.next = byId("film-next");
    ui.play = byId("film-play");
    ui.dots = byId("film-dots");
    ui.photoWrap = document.querySelector(".film__photo-wrap");

    if (!ui.photoA) return; // scene not present

    renderDots();
    // Give the first slide its correct frame shape before it has loaded.
    if (slides[0]) setFrameRatio(slides[0].ratio);
    show(0);
    setPlayUi();

    if (ui.prev) ui.prev.addEventListener("click", prev);
    if (ui.next) ui.next.addEventListener("click", next);
    if (ui.play) ui.play.addEventListener("click", togglePlay);

    // Keyboard support when focus is inside the film area
    var film = document.querySelector(".film");
    if (film) {
      film.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
        if (e.key === "ArrowRight") { e.preventDefault(); next(); }
      });
    }

    // Pause auto-play when leaving the memories scene; resume only manually.
    document.addEventListener("bwl:scenebeforechange", function (e) {
      if (e && e.detail && e.detail.from === "memories") stop();
    });
  }

  BWL.memories = {
    slides: slides,
    get index() { return index; },
    go: go,
    next: next,
    prev: prev,
    play: start,
    pause: stop
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind, { once: true });
  } else {
    bind();
  }
})();
