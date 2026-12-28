/* Happy Birthday, Kitty ❤️ : small enhancements only. The page works fully without this file. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  if (!reduceMotion) {
    setupMotion();
    setupPetalSky();
  }
  setupMusic();

  /* ------------------------------------------------------------------
     Motion: swaying flowers, drifting petals, scroll-linked dissolves.
     Skipped entirely when the visitor prefers reduced motion.
     ------------------------------------------------------------------ */
  function setupMotion() {
    var sections = Array.prototype.slice.call(document.querySelectorAll("main > section"));

    // 1. Let the gentle swaying run only while its section is on (or near) the screen.
    if ("IntersectionObserver" in window) {
      root.classList.add("motion-managed");
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            entry.target.classList.toggle("is-live", entry.isIntersecting);
          });
        },
        { rootMargin: "15% 0px 15% 0px" }
      );
      sections.forEach(function (section) {
        io.observe(section);
      });
    }

    // 2. Scroll-linked effects. Browsers with CSS scroll-driven animations
    //    (Safari 26+, Chrome 115+) do it natively in styles.css.
    var supports = window.CSS && CSS.supports;
    if (supports && CSS.supports("animation-timeline: view()") && CSS.supports("view-timeline-name: --section")) {
      root.classList.add("sda");
      return;
    }
    // Otherwise drive the same values from a light requestAnimationFrame loop.
    if (!("translate" in root.style) || !("rotate" in root.style)) return; // very old browsers stay static
    root.classList.add("js-motion");

    var groups = sections.map(function (section) {
      return {
        el: section,
        dz: Array.prototype.slice.call(section.querySelectorAll(".dz")),
        deco: Array.prototype.slice.call(section.querySelectorAll(".deco")).map(function (el) {
          return { el: el, fade: !el.classList.contains("deco--nofade") };
        })
      };
    });

    function readVars() {
      groups.forEach(function (g) {
        g.deco.forEach(function (d) {
          var cs = getComputedStyle(d.el);
          d.dx = parseFloat(cs.getPropertyValue("--dx")) || 0;
          d.dy = parseFloat(cs.getPropertyValue("--dy")) || 0;
          d.rot = parseFloat(cs.getPropertyValue("--rot")) || 0;
          d.spin = parseFloat(cs.getPropertyValue("--spin")) || 0;
        });
      });
    }

    function clamp01(v) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }
    function easeOut(t) {
      return 1 - (1 - t) * (1 - t);
    }
    function easeIn(t) {
      return t * t;
    }

    // Same ranges as the CSS version: words arrive over the first 62% of the
    // section's "entry" and soften over the last 68% of its "exit".
    function update() {
      ticking = false;
      var vh = window.innerHeight || root.clientHeight;
      groups.forEach(function (g) {
        var r = g.el.getBoundingClientRect();
        var h = r.height || 1;
        var span = Math.min(h, vh);
        var entry = clamp01((vh - r.top) / span / 0.62);
        var exit = clamp01(((span - r.bottom) / span - 0.32) / 0.68);
        var cover = clamp01((vh - r.top) / (vh + h));

        var textOpacity = exit > 0 ? 1 - 0.78 * easeIn(exit) : easeOut(entry);
        var rise = 22 * (1 - easeOut(entry));
        g.dz.forEach(function (el) {
          el.style.opacity = textOpacity.toFixed(3);
          el.style.translate = "0px " + rise.toFixed(2) + "px";
        });

        var decoOpacity = exit > 0 ? 1 - 0.85 * easeIn(exit) : easeOut(entry);
        g.deco.forEach(function (d) {
          var k = cover * 2 - 1; // -1 .. 1 across the section's journey
          d.el.style.translate = (d.dx * k).toFixed(2) + "px " + (-d.dy * k).toFixed(2) + "px";
          d.el.style.rotate = (d.rot + d.spin * k).toFixed(2) + "deg";
          if (d.fade) d.el.style.opacity = decoOpacity.toFixed(3);
        });
      });
    }

    var ticking = false;
    function request() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    readVars();
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", function () {
      readVars();
      request();
    });
  }

  /* ------------------------------------------------------------------
     Floating rose petals (V2.1): real petal photos carried by a breeze
     across the whole screen, through every section. Each petal has its
     own size, depth, speed, path and tumble. When a petal leaves the
     screen it is given a fresh path off-screen, so nothing ever jumps.
     ------------------------------------------------------------------ */
  function setupPetalSky() {
    var vw = window.innerWidth || root.clientWidth;
    if ((window.innerHeight || root.clientHeight) <= 500) vw = Math.min(vw, 400); // sideways phone: use the phone petal settings
    var count = vw >= 1100 ? 20 : vw >= 700 ? 17 : 15;    // desktop / tablet / phone (a few are always off-screen)
    var scale = vw >= 1100 ? 1.3 : vw >= 700 ? 1.15 : 1;
    var images = ["assets/images/petal-1.webp", "assets/images/petal-2.webp", "assets/images/petal-3.webp"];
    var breeze = Math.random() < 0.5 ? 1 : -1;            // the breeze blows one way per visit

    function rand(a, b) {
      return a + Math.random() * (b - a);
    }
    function px(v) {
      return v.toFixed(1) + "px";
    }

    // A path through the screen at the petal's angle, through a random point,
    // extended well past both edges so it starts and ends out of sight, with a soft bow.
    function newPath(p) {
      var W = window.innerWidth || root.clientWidth;
      var H = window.innerHeight || root.clientHeight;
      // Prefer paths that spend most of their time on screen, and keep each petal's
      // speed in a natural range (its duration stays the same, so retry paths that are
      // far shorter or longer than its first one).
      for (var tries = 0; tries < 12; tries++) {
      var dir = Math.random() < 0.8 ? breeze : -breeze;   // the odd eddy blows the other way
      var ang = rand(p.angle[0], p.angle[1]) * Math.PI / 180;
      var vx = dir * Math.cos(ang), vy = Math.sin(ang);    // unit direction, always a little downward
      var qx = rand(0.05, 0.95) * W, qy = rand(0.05, 0.95) * H;
      // distance back to where the line enters the screen and forward to where it leaves
      function reach(sign) {
        var t = Infinity;
        var sx = vx * sign, sy = vy * sign;
        if (sx > 1e-6) t = Math.min(t, (W - qx) / sx);
        if (sx < -1e-6) t = Math.min(t, -qx / sx);
        if (sy > 1e-6) t = Math.min(t, (H - qy) / sy);
        if (sy < -1e-6) t = Math.min(t, -qy / sy);
        return t;
      }
      var margin = p.size * 1.5 + p.reach + 40;           // fully out of sight, flutter included
      // how far a point on the line lies outside the screen (negative when inside)
      function outside(t) {
        var x = qx + vx * t, y = qy + vy * t;
        return Math.max(-x, x - W, -y, y - H);
      }
      var t0 = -reach(-1), t1 = reach(1);
      var visible = t1 - t0;
      for (var n = 0; n < 400 && outside(t0) < margin; n++) t0 -= 8;
      for (n = 0; n < 400 && outside(t1) < margin; n++) t1 += 8;
      var len = t1 - t0;
      var mostlyVisible = visible / len > (tries < 9 ? 0.68 : 0.5);
      if (mostlyVisible && (!p.base || (len > p.base * 0.6 && len < p.base * 1.5))) break;
      }
      if (!p.base) p.base = len;
      var bow = rand(0.06, 0.14) * len * (Math.random() < 0.5 ? -1 : 1);   // sideways curve at the middle
      var nx = -vy, ny = vx;                                                 // perpendicular to the path
      var names = [["--ax", "--ay"], ["--bx", "--by"], ["--cx", "--cy"], ["--dx2", "--dy2"], ["--ex", "--ey"]];
      var s = p.el.style;
      for (var k = 0; k < 5; k++) {
        var f = k / 4;
        var along = t0 + len * f;
        var off = bow * Math.sin(Math.PI * f);
        s.setProperty(names[k][0], px(qx + vx * along + nx * off));
        s.setProperty(names[k][1], px(qy + vy * along + ny * off));
      }
      return len;
    }

    var sky = document.createElement("div");
    sky.className = "petal-sky";
    sky.setAttribute("aria-hidden", "true");
    var petals = [];

    for (var i = 0; i < count; i++) {
      // depth: about 45% far away, 35% in the middle, 20% close to the viewer
      var r = (i + 0.5) / count;
      var depth = r < 0.45 ? rand(0, 0.28) : r < 0.8 ? rand(0.38, 0.62) : rand(0.75, 1);
      var kind = Math.random();
      var p = {
        // mostly diagonal, some drifting across, some falling almost straight down
        angle: kind < 0.55 ? [28, 58] : kind < 0.8 ? [8, 22] : [66, 84],
        size: (18 + depth * 26) * scale * rand(0.9, 1.1),
        el: document.createElement("span")
      };
      var across = kind >= 0.55 && kind < 0.8;
      p.sway = (across ? 10 : 18 + depth * 22) * scale * rand(0.8, 1.2);
      p.bob = (across ? 26 + depth * 18 : 8 + depth * 10) * rand(0.8, 1.2);
      p.reach = Math.max(p.sway, p.bob);
      p.el.className = "fly";
      var flutter = document.createElement("span");
      flutter.className = "flutter";
      var tumble = document.createElement("span");
      tumble.className = "tumble" + (Math.random() < 0.4 ? " is-wobble" : "") + (Math.random() < 0.5 ? " is-mirrored" : "");
      var img = document.createElement("img");
      img.src = images[i % images.length];
      img.alt = "";
      img.decoding = "async";
      tumble.appendChild(img);
      flutter.appendChild(tumble);
      p.el.appendChild(flutter);

      var length = newPath(p);
      var speed = (48 + depth * 82) * rand(0.88, 1.15) * (scale > 1 ? 1.18 : 1);   // px per second
      var dur = Math.max(6, length / speed);
      var s = p.el.style;
      s.setProperty("--size", px(p.size));
      s.setProperty("--op", (0.72 + depth * 0.24).toFixed(2));
      s.setProperty("--dur", dur.toFixed(2) + "s");
      s.setProperty("--delay", (-rand(0, dur)).toFixed(2) + "s");               // already mid-flight on arrival
      s.setProperty("--sa", px(p.sway));
      s.setProperty("--sb", px(p.bob));
      s.setProperty("--sdur", rand(2.6, 4.6).toFixed(2) + "s");
      s.setProperty("--sdelay", (-rand(0, 5)).toFixed(2) + "s");
      s.setProperty("--tdur", rand(2.8, 6).toFixed(2) + "s");
      s.setProperty("--tdelay", (-rand(0, 6)).toFixed(2) + "s");
      s.setProperty("--r0", rand(0, 360).toFixed(0) + "deg");
      s.setProperty("--rz", (rand(25, 70) * (Math.random() < 0.5 ? -1 : 1)).toFixed(0) + "deg");
      s.setProperty("--ry", rand(15, 45).toFixed(0) + "deg");

      // recycle: each crossing ends out of sight; the next one starts out of sight on a new path
      p.el.addEventListener("animationiteration", (function (petal) {
        return function (e) {
          if (e.animationName === "petal-fly") newPath(petal);
        };
      })(p));
      petals.push(p);
      sky.appendChild(p.el);
    }

    document.body.appendChild(sky);
    root.classList.add("petals-flying");

    // pause everything while the tab is hidden
    document.addEventListener("visibilitychange", function () {
      sky.classList.toggle("is-paused", document.hidden);
    });

    // recalibrate petal trajectories when rotating between portrait and landscape
    // (ignores small vertical-only resizes caused by Safari's collapsing address bar)
    var lastWidth = window.innerWidth || root.clientWidth;
    var resizeTimer = 0;
    function handleViewportChange() {
      var nextWidth = window.innerWidth || root.clientWidth;
      if (Math.abs(nextWidth - lastWidth) < 40) return;
      lastWidth = nextWidth;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        for (var j = 0; j < petals.length; j++) {
          petals[j].base = 0;
          newPath(petals[j]);
        }
      }, 180);
    }
    window.addEventListener("resize", handleViewportChange, { passive: true });
    window.addEventListener("orientationchange", handleViewportChange, { passive: true });
  }

  /* ------------------------------------------------------------------
     Optional music. Shown only when <body data-music="assets/audio/your-file.mp3"> is set.
     Off by default: it plays only after a tap and can be paused at any time.
     ------------------------------------------------------------------ */
  function setupMusic() {
    var src = document.body.getAttribute("data-music");
    if (!src) return;

    var audio = new Audio();
    audio.preload = "none";
    audio.loop = true;
    audio.src = src;
    audio.volume = 0.6;

    var note =
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9 17.5a3 3 0 1 1-2-2.83V5.5l11-2.5v11.5a3 3 0 1 1-2-2.83V7.6l-7 1.6z"/></svg>';
    var button = document.createElement("button");
    button.type = "button";
    button.className = "music";
    button.setAttribute("aria-pressed", "false");
    button.innerHTML = note + '<span class="music__label">Play music</span>';
    var label = button.querySelector(".music__label");

    function setState(playing) {
      button.setAttribute("aria-pressed", playing ? "true" : "false");
      label.textContent = playing ? "Pause music" : "Play music";
    }

    button.addEventListener("click", function () {
      if (audio.paused) {
        var attempt = audio.play();
        if (attempt && attempt.catch) {
          attempt.then(function () { setState(true); }).catch(function () { setState(false); });
        } else {
          setState(true);
        }
      } else {
        audio.pause();
        setState(false);
      }
    });
    audio.addEventListener("ended", function () { setState(false); });
    audio.addEventListener("error", function () { button.hidden = true; });

    document.body.appendChild(button);
  }
})();
