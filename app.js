/*
 * Glacier Bank training replica - classroom phishing-awareness demo.
 *
 * SAFETY DESIGN (enforced by `make check`):
 *   - The login form has no action/method and this script makes NO network
 *     calls. Whatever a student types stays in their own browser and is shown
 *     back to them to illustrate what a real phishing site would have stolen.
 *   - Nothing is stored, logged to a server, or transmitted anywhere.
 */

(function () {
  "use strict";

  var form = document.getElementById("login-form");
  var overlay = document.getElementById("capture-overlay");
  var terminal = document.getElementById("capture-terminal");
  var closeBtn = document.getElementById("capture-close");
  var resetBtn = document.getElementById("capture-reset");

  function nowStamp() {
    return new Date().toLocaleString();
  }

  function showCapture(username, password) {
    var ua = navigator.userAgent;
    var lines = [
      "[attacker console] incoming victim submission",
      "timestamp : " + nowStamp(),
      "page      : fake 'Glacier Bank' login (not the real bank)",
      "-----------------------------------------------",
      "username  : " + (username || "(blank)"),
      "password  : " + (password || "(blank)"),
      "-----------------------------------------------",
      "browser   : " + ua,
      "",
      "NOTE: On a real phishing site these credentials would now be",
      "      POSTed to the attacker. Here they never left your browser."
    ];
    terminal.textContent = lines.join("\n");
    overlay.hidden = false;
  }

  function hideCapture() {
    overlay.hidden = true;
    terminal.textContent = "";
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // never navigate, never submit anywhere
      var username = document.getElementById("username").value;
      var password = document.getElementById("password").value;
      showCapture(username, password);
      form.reset();
    });
  }

  if (closeBtn) { closeBtn.addEventListener("click", hideCapture); }
  if (resetBtn) { resetBtn.addEventListener("click", hideCapture); }
  if (overlay) {
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) { hideCapture(); }
    });
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { hideCapture(); }
  });
})();

// Dead links in the replica just explain they are inert, so nobody expects
// a working banking feature out of a classroom demo.
function demoNav(event) {
  event.preventDefault();
  alert("This is a training replica. That link is not wired up.");
  return false;
}
