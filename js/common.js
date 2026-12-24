// xss 방어
function escapeHTML(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

// 로딩/에러/예외 등 처리
function setState(el, kind, message) {
  let msg = el.previousElementSibling;
  if (!msg || !msg.classList.contains("state-msg")) {
    msg = document.createElement("p");
    msg.setAttribute("role", "status");
    msg.setAttribute("aria-live", "polite");
    el.before(msg);
  }
  msg.className = "state-msg";
  if (kind === "done") {
    msg.textContent = "";
    msg.hidden = true;
  } else {
    msg.classList.add("is-" + kind);   // is-loading, is-empty, is-error(색은 common.css)
    msg.textContent = message;
    msg.hidden = false;
  }
  el.dataset.state = kind;
}