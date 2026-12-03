/*
 * Glacier Bank training replica - classroom phishing-awareness demo.
 *
 * SAFETY DESIGN (enforced by `make check`):
 *   - No form has an action/method and this script makes NO network calls.
 *     Whatever a student types (username, password, and the fake 2FA code)
 *     stays in their own browser and is shown back to them to illustrate what
 *     a real phishing site would have stolen.
 *   - Nothing is stored, logged to a server, or transmitted anywhere.
 */

(function () {
  "use strict";

  var loginForm = document.getElementById("login-form");
  var otpOverlay = document.getElementById("otp-overlay");
  var otpForm = document.getElementById("otp-form");
  var otpClose = document.getElementById("otp-close");

  var captureOverlay = document.getElementById("capture-overlay");
  var terminal = document.getElementById("capture-terminal");
  var captureClose = document.getElementById("capture-close");
  var captureReset = document.getElementById("capture-reset");

  var revealToggle = document.getElementById("reveal-toggle");

  // Values captured during the current fake login. Kept in memory only.
  var captured = { username: "", password: "", otp: "" };

  function nowStamp() {
    return new Date().toLocaleString();
  }

  function show(el) { if (el) { el.hidden = false; } }
  function hide(el) { if (el) { el.hidden = true; } }

  function showCapture() {
    var lines = [
      "[attacker console] incoming victim submission",
      "timestamp : " + nowStamp(),
      "page      : fake 'Glacier Bank' login (not the real bank)",
      "-----------------------------------------------",
      "username  : " + (captured.username || "(blank)"),
      "password  : " + (captured.password || "(blank)"),
      "2fa code  : " + (captured.otp || "(not entered)"),
      "-----------------------------------------------",
      "browser   : " + navigator.userAgent,
      "",
      "NOTE: On a real phishing site all of this, including the 2FA code,",
      "      would be relayed to the attacker in real time. Here it never",
      "      left your browser."
    ];
    terminal.textContent = lines.join("\n");
    show(captureOverlay);
  }

  function resetFlow() {
    captured = { username: "", password: "", otp: "" };
    hide(otpOverlay);
    hide(captureOverlay);
    terminal.textContent = "";
    if (loginForm) { loginForm.reset(); }
    if (otpForm) { otpForm.reset(); }
  }

  // Step 1: the login. Grab username + password, then ask for the fake 2FA code.
  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      captured.username = document.getElementById("username").value;
      captured.password = document.getElementById("password").value;
      show(otpOverlay);
      var code = document.getElementById("otp-code");
      if (code) { code.focus(); }
    });
  }

  // Step 2: the fake 2FA code, then reveal everything the page captured.
  if (otpForm) {
    otpForm.addEventListener("submit", function (event) {
      event.preventDefault();
      captured.otp = document.getElementById("otp-code").value;
      hide(otpOverlay);
      showCapture();
    });
  }

  if (otpClose) { otpClose.addEventListener("click", function () { hide(otpOverlay); showCapture(); }); }
  if (captureClose) { captureClose.addEventListener("click", resetFlow); }
  if (captureReset) { captureReset.addEventListener("click", resetFlow); }

  [otpOverlay, captureOverlay].forEach(function (ov) {
    if (!ov) { return; }
    ov.addEventListener("click", function (event) {
      if (event.target === ov) { hide(ov); }
    });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { hide(otpOverlay); hide(captureOverlay); }
  });

  // Instructor toggle: annotate every phishing tell on the page.
  if (revealToggle) {
    revealToggle.addEventListener("click", function () {
      var on = document.body.classList.toggle("reveal");
      revealToggle.setAttribute("aria-pressed", on ? "true" : "false");
      revealToggle.innerHTML = on
        ? "🔍 Hide phishing red flags"
        : "🔍 Reveal phishing red flags";
    });
  }
})();

// Dead links in the replica just explain they are inert, so nobody expects
// a working banking feature out of a classroom demo.
function demoNav(event) {
  event.preventDefault();
  alert("This is a training replica. That link is not wired up.");
  return false;
}
