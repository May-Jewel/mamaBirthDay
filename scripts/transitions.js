/* ==========================================================================
   Blooming With Love — transitions.js
   The single place responsible for moving between scenes. Other modules ask
   BWL.transitions.goTo("bouquet") and never touch scene classes themselves.
   ========================================================================== */

(function () {
  "use strict";

  var BWL = (window.BWL = window.BWL || {});
  var reduceMotion = null;
  var token = 0;

  function scenes() {
    return Array.prototype.slice.call(document.querySelectorAll(".scene[data-scene]"));
  }

  function sceneName(scene) {
    return scene ? scene.getAttribute("data-scene") : null;
  }

  function focusScene(scene, options) {
    if (options.focus === false) return;
    var target = scene.querySelector("[data-scene-title]") || scene;
    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1");
    }
    target.focus({ preventScroll: true });
  }

  BWL.motion = {
    reduced: function () {
      if (!reduceMotion && window.matchMedia) {
        reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
      }
      return reduceMotion ? reduceMotion.matches : false;
    }
  };

  var transitions = {
    current: null,

    /**
     * Show a scene by name ("garden", "bouquet", "memories", "letter").
     * Returns false when the requested scene is unknown or already visible.
     */
    goTo: function (name, options) {
      options = options || {};

      var next = document.getElementById("scene-" + name);
      if (!next || next === transitions.current) return false;

      var from = sceneName(transitions.current);
      var myToken = ++token;

      // Let modules put the outgoing/next scene back into its starting state
      // before it fades in, so an old sequence can never flash during the
      // crossfade.
      document.dispatchEvent(new CustomEvent("bwl:scenebeforechange", {
        detail: { from: from, to: name }
      }));

      scenes().forEach(function (scene) {
        var isActive = scene === next;
        scene.classList.toggle("is-active", isActive);
        scene.setAttribute("aria-hidden", isActive ? "false" : "true");
        if (isActive) {
          scene.removeAttribute("inert");
        } else {
          scene.setAttribute("inert", "");
        }
      });

      next.scrollTop = 0;
      transitions.current = next;

      if (BWL.state) BWL.state.scene = name;
      document.body.setAttribute("data-scene", name);

      // Wait for the crossfade to settle, then move focus and announce.
      window.setTimeout(function () {
        if (myToken !== token) return;
        focusScene(next, options);
        document.dispatchEvent(new CustomEvent("bwl:scenechange", {
          detail: { from: from, to: name }
        }));
      }, BWL.motion.reduced() ? 0 : 150);

      return true;
    },

    /** Adopt whatever scene the HTML marked as active. */
    init: function () {
      var active = document.querySelector(".scene.is-active") || document.getElementById("scene-garden");
      if (!active) return;

      transitions.current = active;
      var name = sceneName(active);

      scenes().forEach(function (scene) {
        var isActive = scene === active;
        scene.classList.toggle("is-active", isActive);
        scene.setAttribute("aria-hidden", isActive ? "false" : "true");
        if (isActive) {
          scene.removeAttribute("inert");
        } else {
          scene.setAttribute("inert", "");
        }
      });

      if (BWL.state) BWL.state.scene = name;
      document.body.setAttribute("data-scene", name);
    }
  };

  BWL.transitions = transitions;
})();
