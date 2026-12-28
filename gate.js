/* Passcode screen and visit timing. */
(function () {
  "use strict";
  var cfg = window.KB_CONFIG || {};
  var root = document.documentElement;
  if (!cfg.url || !cfg.key) return;
  var IDLE_MS = 60000, BEAT_MS = 10000;

  function rpc(name, body, keepalive) {
    var headers = { apikey: cfg.key, "Content-Type": "application/json" };
    if (cfg.key.indexOf("eyJ") === 0) headers.Authorization = "Bearer " + cfg.key;
    var stop = window.AbortController ? new AbortController() : null;
    if (stop) setTimeout(function () { stop.abort(); }, 8000);
    return fetch(cfg.url.replace(/\/+$/, "") + "/rest/v1/rpc/" + name, {
      method: "POST", headers: headers, body: JSON.stringify(body),
      keepalive: !!keepalive, signal: stop ? stop.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text().then(function (t) { return t ? JSON.parse(t) : null; });
    });
  }

  function track(session) {
    var active = 0, last = Date.now(), touched = Date.now(), deepest = 0;
    function measure() {
      var h = root.scrollHeight;
      if (h) deepest = Math.max(deepest, Math.min(100, Math.round((window.scrollY + window.innerHeight) / h * 100)));
    }
    window.addEventListener("scroll", measure, { passive: true });
    measure();
    function tick() {
      var now = Date.now();
      // count only while the page is on screen and was used in the last minute
      if (!document.hidden) active += Math.max(0, Math.min(now, touched + IDLE_MS) - last);
      last = now;
    }
    function send(keepalive) {
      rpc("kb_beat", { p_session: session, p_active: Math.round(active / 1000), p_scroll: deepest }, keepalive).catch(function () {});
    }
    ["pointerdown", "touchstart", "scroll", "keydown", "mousemove"].forEach(function (ev) {
      window.addEventListener(ev, function () { tick(); touched = Date.now(); }, { passive: true });
    });
    setInterval(function () {
      tick();
      if (!document.hidden && Date.now() - touched < IDLE_MS + BEAT_MS) send();
    }, BEAT_MS);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        var now = Date.now();
        active += Math.max(0, Math.min(now, touched + IDLE_MS) - last);
        last = now;
        send(true);
      } else {
        last = touched = Date.now();
      }
    });
    window.addEventListener("pagehide", function () { tick(); send(true); });
  }

  root.classList.add("gated");
  function open() {
    root.classList.remove("gated");
    var g = document.querySelector(".gate");
    if (g) g.remove();
    window.scrollTo(0, 0);
  }

  var gate = document.createElement("div");
  gate.className = "gate";
  gate.innerHTML =
    '<form class="gate__box">' +
    '<label class="gate__title" for="gate-code">For someone special</label>' +
    '<input id="gate-code" type="password" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Enter your code">' +
    '<button type="submit">Open</button>' +
    '<p class="gate__note">...</p>' +
    '<p class="gate__error" role="alert"></p>' +
    "</form>";
  document.body.appendChild(gate);
  var form = gate.querySelector("form"), input = gate.querySelector("input"),
      button = gate.querySelector("button"), error = gate.querySelector(".gate__error");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var code = input.value.trim();
    if (!code) return;
    button.disabled = true;
    error.textContent = "";
    rpc("kb_enter", { p_code: code, p_device: navigator.userAgent, p_screen: screen.width + "x" + screen.height })
      .then(function (res) {
        if (!res || !res.ok) {
          button.disabled = false;
          error.textContent = "That code didn’t work. Try again.";
          return;
        }
        if (res.role === "admin") {
          try { sessionStorage.setItem("kbAdmin", code); } catch (x) {}
          location.href = "dashboard.html";
          return;
        }
        open();
        track(res.session);
      })
      .catch(open); // if the server is unreachable, never lock the gift away
  });
})();
