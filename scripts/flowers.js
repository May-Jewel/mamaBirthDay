/* ==========================================================================
   Blooming With Love — flowers.js
   Scene 2: interactive flowers, each with its own handwritten note.
   Tapping a flower opens its note over the bouquet; the ✕ closes it so the
   next flower can be picked. Data drives the arrangement; the DOM is built
   once and then updated by selection state. No personal memories are
   invented — messages are the warm, general kind a child can give their mom.
   ========================================================================== */

(function () {
  "use strict";

  var BWL = (window.BWL = window.BWL || {});
  var data = [
    { id: "tulip-1", type: "tulip", kind: "Tulip", label: "A tulip for gratitude",  x: 17, y: 45, size: 92,  rot: -10, z: 4, scale: 1.00,
      image: "",
      note: "မေမေ့ရဲ့ အသေးအဖွဲလေးတွေကအစ မေမေလုပ်ပေးခဲ့သမျှ အရာအားလုံးအတွက်ကျေးဇူးတင်ပါတယ်။" },
    { id: "tulip-2", type: "tulip", kind: "Tulip", label: "A tulip for love",       x: 45, y: 39, size: 86,  rot: 9,   z: 3, scale: 0.98,
      image: "",
      note: "မေ​မေ့ဘက်ကအမြဲမိသားစုကိုဂရုစိုက်ပြီး သည်းခံ​စောင့်​ရှောက်​ပေးခဲ့တာ​တွေအကုန်လုံးအတွက်​ကျေးဇူးတင်ပါတယ်" },
    { id: "tulip-3", type: "tulip", kind: "Tulip", label: "A tulip for appreciation",x: 50, y: 48, size: 82,  rot: -4,  z: 7, scale: 0.96,
      image: "",
      note: "မေမေ့ရဲ့ သည်းခံပေးမှုတွေ၊ ဂရုစိုက်ပေးမှုတွေနဲ့ ဘယ်အချိန်မဆို သမီးတို့ဘေးမှာ ရှိနေပေးတတ်တဲ့မေမေ့ကို အများကြီးကျေးဇူးတင်ပါတယ်။" },

    /*{ id: "rose-1", type: "rose", kind: "Rose", label: "A rose for admiration",  x: 50, y: 26, size: 112, rot: -3,  z: 8, scale: 1.04,
      image: "",
      note: "I admire the person you are — your kindness, your strength, and the gentle way you carry so much." },*/
    { id: "rose-2", type: "rose", kind: "Rose", label: "A rose for your strength", x: 32, y: 47, size: 96,  rot: -14, z: 9, scale: 1.00,
      image: "",
      note: "မေမေ့ကို ချစ်တဲ့အချစ်တွေဟာ စကားလုံးတွေနဲ့ ဖော်ပြလို့မရနိုင်လောက်အောင် များပြားပါတယ်။" },
    { id: "rose-3", type: "rose", kind: "Rose", label: "A rose for what I love about you", x: 58, y: 52, size: 92, rot: 12, z: 6, scale: 0.98,
      image: "",
      note: "မေမေရှိနေရုံနဲ့ အရာအားလုံးအဆင်ပြေတယ်လို့ခံစားရတဲ့ အဲဒီအငွေ့အသက်လေးတွေကိုတန်ဖိုးထားပါတယ်။ တကယ်တော့ အိမ်ဆိုတာနေရာတစ်ခုထက် မေမေရှိနေတဲ့နေရာလေးလို့တောင်ထင်မိတယ်။" },

    { id: "peony-1", type: "peony", kind: "Peony", label: "A peony for your happiness", x: 70, y: 48, size: 104, rot: -7, z: 5, scale: 1.02,
      image: "",
      note: "ဒီနေ့လေးမှာ မေမေဟာ တခြားသူတွေကိုပေးခဲ့ဖူးတဲ့ ပျော်ရွှင်မှုတွေထက်တောင်ပိုမိုများတဲ့ ပျော်ရွှင်မှုတွေကိုပြန်လည်ရရှိပါစေ။ မေမေ့ရဲ့အပြုံးတွေ ဒီနေ့ထက် နေ့တိုင်းပိုပြီးလှပနေပါစေ။" },
    { id: "peony-2", type: "peony", kind: "Peony", label: "A peony for your wishes",   x: 62, y: 68, size: 98,  rot: 10,  z: 8, scale: 0.98,
      image: "",
      note: "မေမေ မက်ခဲ့ဖူးတဲ့အိပ်မက်လေးတွေ တစ်ခုချင်းစီအကောင်အထည်ဖော်နိုင်ပါစေ။ စိတ်ပေါ့ပါးရတဲ့ နေ့ရက်လေးတွေပိုင်ဆိုင်နိုင်ပါစေ။" },
    { id: "peony-3", type: "peony", kind: "Peony", label: "A peony for peace and rest",x: 17, y: 55, size: 88,  rot: -16, z: 6, scale: 0.95,
      image: "",
      note: "အမြဲတမ်းတခြားသူတွေအတွက်စဉ်းစားပေးနေတဲ့ မေမေ့အနေနဲ့ တစ်ခါတစ်လေ ကိုယ့်အတွက်လည်းစဉ်းစားဖို့ မမေ့ပါနဲ့နော်။ မေမေလည်း အများကြီးချစ်ခြင်းခံထိုက်တဲ့သူတစ်ယောက်ဆိုတာ ဘယ်တော့မှမမေ့ပါနဲ့။" },

    /*{ id: "daisy-1", type: "daisy", kind: "Daisy", label: "A daisy for childhood memories", x: 82, y: 24, size: 82,  rot: 14,  z: 4, scale: 0.96,
      image: "",
      note: "မေမေ့အတွက်အများကြီးလုပ်ပေးချင်တယ်။ မေမေလိုချင်တာတွေကို အကုန်ဝယ်ပေးချင်တယ်။" },*/
    { id: "daisy-2", type: "daisy", kind: "Daisy", label: "A daisy for a funny memory", x: 51, y: 71, size: 84,  rot: 5,   z: 10, scale: 0.98,
      image: "",
      note: "​အမြဲကျန်းကျန်းမာမာ​ပျော်​ပျော်ရွှင်ရွှင်နဲ့ဖြတ်သန်းနိုင်ဖို ဆု​တောင်းပါတယ်​မေ​မေ။" },
    { id: "daisy-3", type: "daisy", kind: "Daisy", label: "A daisy for everyday moments", x: 25, y: 59, size: 76,  rot: -18, z: 2, scale: 0.92,
      image: "",
      note: "ဒီ ၅၇ နှစ်ပြည့်မွေးနေ့မှစ၍ ဘဝမှာ လိုချင်တဲ့အရာတိုင်း၊ တောင်းတဲ့ဆုတိုင်းပြည့်ပါစေလို့ ဆုတောင်းပေးပါတယ်။" }
  ];

  // Hotspot sizes above are authored in pixels against the bouquet canvas at
  // its desktop size (38rem = 608px). Converting them to percentages means
  // the touch targets scale with the photo, so the tappable pixels sit over
  // the same petals on a desktop and on a phone instead of growing relative
  // to the bouquet on smaller screens.
  var DESIGN_CANVAS_WIDTH = 608;

  var selected = null;
  var ui = {};

  function svgNS(tag) { return document.createElementNS("http://www.w3.org/2000/svg", tag); }

  function useRef(href) {
    var el = svgNS("use");
    el.setAttribute("href", href);
    el.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", href);
    return el;
  }

  function buildBloom(type) {
    var g = svgNS("g");
    if (type === "tulip") {
      g.appendChild(useRef("#bloom-tulip"));
      g.setAttribute("transform", "translate(50 82)");
    } else if (type === "rose") {
      g.appendChild(useRef("#bloom-rose"));
      g.setAttribute("transform", "translate(50 52) scale(0.82)");
    } else if (type === "peony") {
      g.appendChild(useRef("#bloom-peony"));
      g.setAttribute("transform", "translate(50 54) scale(0.74)");
    } else {
      g.appendChild(useRef("#bloom-daisy"));
      g.setAttribute("transform", "translate(50 54) scale(0.74)");
    }
    return g;
  }

  function buildFlower(item) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "flower flower--hotspot flower--" + item.type;
    btn.dataset.flower = item.id;
    btn.style.setProperty("--x", item.x + "%");
    btn.style.setProperty("--y", item.y + "%");
    btn.style.setProperty(
      "--size",
      (item.size / DESIGN_CANVAS_WIDTH * 100).toFixed(4) + "%"
    );
    btn.style.setProperty("--rot", item.rot + "deg");
    btn.style.setProperty("--z", String(item.z));
    btn.style.setProperty("--s", String(item.scale));
    btn.setAttribute("aria-label", item.label);
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-describedby", "message-card");
    btn.title = item.label;

    // Visible name label (shown on hover/focus/selection).
    var name = document.createElement("span");
    name.className = "flower__name";
    name.textContent = item.label;
    btn.appendChild(name);

    // Small marker shown after the flower has been opened.
    var mark = document.createElement("span");
    mark.className = "flower__opened-mark";
    mark.setAttribute("aria-hidden", "true");
    btn.appendChild(mark);

    return btn;
  }

  function countText() {
    var n = BWL.flowers.opened.length;
    return n + " of " + data.length + " notes opened";
  }

  function updateProgress() {
    var opened = BWL.flowers.opened.length;
    if (ui.count) ui.count.textContent = String(opened);
    if (ui.total) ui.total.textContent = String(data.length);
    if (ui.progress) ui.progress.setAttribute("aria-label", countText());

    // main.js uses this to unlock the film present once every note is read.
    document.dispatchEvent(new CustomEvent("bwl:flowersprogress", {
      detail: { opened: opened, total: data.length }
    }));
  }

  function setSelection(id) {
    var item = null;
    for (var i = 0; i < data.length; i++) if (data[i].id === id) { item = data[i]; break; }
    if (!item) return;

    selected = id;
    ui.canvas.classList.add("has-selection");

    var buttons = ui.canvas.querySelectorAll(".flower");
    for (var b = 0; b < buttons.length; b++) {
      var on = buttons[b].dataset.flower === id;
      buttons[b].classList.toggle("is-selected", on);
      buttons[b].setAttribute("aria-pressed", on ? "true" : "false");
    }

    ui.cardType.textContent = "A " + item.kind.toLowerCase() + " for you";
    ui.cardTitle.textContent = item.label.replace(/^A (tulip|rose|peony|daisy) for /i, "For ");
    ui.cardBody.textContent = item.note;
    if (ui.paper) ui.paper.scrollTop = 0;
    ui.card.classList.add("is-open");
    ui.card.removeAttribute("aria-hidden");
    ui.card.removeAttribute("inert");

    // Keep the bouquet out of the tab order while the note floats over it.
    if (ui.stage) ui.stage.setAttribute("inert", "");
    if (ui.cardClose) ui.cardClose.focus({ preventScroll: true });

    if (BWL.flowers.opened.indexOf(id) === -1) {
      BWL.flowers.opened.push(id);
      var current = ui.canvas.querySelector('[data-flower="' + id + '"]');
      if (current) current.classList.add("is-opened");
      updateProgress();
    }
  }

  function clearSelection(focusId) {
    selected = null;
    ui.canvas.classList.remove("has-selection");
    var buttons = ui.canvas.querySelectorAll(".flower");
    for (var b = 0; b < buttons.length; b++) {
      buttons[b].classList.remove("is-selected");
      buttons[b].setAttribute("aria-pressed", "false");
    }
    ui.card.classList.remove("is-open");
    if (ui.stage) ui.stage.removeAttribute("inert");

    // Move focus out before hiding the note so aria-hidden never lands on
    // the element that currently has focus.
    if (focusId) {
      var target = ui.canvas.querySelector('[data-flower="' + focusId + '"]');
      if (target) target.focus({ preventScroll: true });
    } else if (ui.card.contains(document.activeElement)) {
      document.activeElement.blur();
    }

    ui.card.setAttribute("aria-hidden", "true");
    ui.card.setAttribute("inert", "");
    ui.cardType.textContent = "A little note";
    ui.cardTitle.textContent = "A note for you";
    ui.cardBody.textContent = "Pick a flower and a little message will bloom here.";
  }

  function render() {
    if (!ui.canvas) return;
    var old = ui.canvas.querySelectorAll(".flower");
    for (var o = 0; o < old.length; o++) old[o].remove();
    for (var i = 0; i < data.length; i++) ui.canvas.appendChild(buildFlower(data[i]));
    // restore opened markers
    for (var j = 0; j < BWL.flowers.opened.length; j++) {
      var btn = ui.canvas.querySelector('[data-flower="' + BWL.flowers.opened[j] + '"]');
      if (btn) btn.classList.add("is-opened");
    }
    updateProgress();
    clearSelection();
  }

  function bind() {
    ui.stage = document.getElementById("bouquet-stage");
    ui.canvas = document.getElementById("bouquet-canvas");
    ui.card = document.getElementById("message-card");
    ui.paper = ui.card ? ui.card.querySelector(".message-card__paper") : null;
    ui.scrim = document.getElementById("message-card-scrim");
    ui.cardType = document.getElementById("message-card-type");
    ui.cardTitle = document.getElementById("message-card-title");
    ui.cardBody = document.getElementById("message-card-body");
    ui.cardClose = document.getElementById("message-card-close");
    ui.count = document.getElementById("bouquet-count");
    ui.total = document.getElementById("bouquet-total");
    ui.progress = document.getElementById("bouquet-progress");
    if (!ui.canvas || !ui.card) return;

    render();

    ui.canvas.addEventListener("click", function (event) {
      var btn = event.target.closest(".flower");
      if (!btn || !ui.canvas.contains(btn)) return;
      var id = btn.dataset.flower;
      if (selected === id) {
        clearSelection(id);
      } else {
        setSelection(id);
      }
    });

    // Read the note, close it with the ✕, then pick the next flower.
    ui.cardClose.addEventListener("click", function () {
      clearSelection(selected);
    });

    if (ui.scrim) {
      ui.scrim.addEventListener("click", function () {
        clearSelection(selected);
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !selected) return;
      var scene = document.getElementById("scene-bouquet");
      if (!scene || !scene.classList.contains("is-active")) return;
      clearSelection(selected);
    });

    // The note is the only thing focusable while it is open.
    ui.card.addEventListener("keydown", function (event) {
      if (event.key !== "Tab" || !ui.card.classList.contains("is-open")) return;
      event.preventDefault();
      if (ui.cardClose) ui.cardClose.focus({ preventScroll: true });
    });

    // A note left open when leaving the bouquet should not come back with us.
    document.addEventListener("bwl:scenebeforechange", function (event) {
      if (event.detail.from === "bouquet" && selected) clearSelection();
    });

    // Reset selection when leaving/re-entering is not required; keep opened state.
  }

  BWL.flowers = {
    data: data,
    opened: [],
    render: render,
    select: setSelection,
    clear: clearSelection
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind, { once: true });
  } else {
    bind();
  }
})();
