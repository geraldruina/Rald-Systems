if (typeof PROJECTS === "undefined") {
  var em = document.getElementById("empty");
  em.hidden = false;
  em.textContent =
    "Systems list not found. Make sure projects.js is uploaded in the same folder as index.html.";
  throw new Error("projects.js is missing or failed to load");
}
var MESSENGER = "https://m.me/61557241619027";
var $ = function (i) {
    return document.getElementById(i);
  },
  cat = "All",
  cur = null;
var peso = function (n) {
  return "₱" + n.toLocaleString("en-PH");
};
var cats = ["All"].concat(
  PROJECTS.map(function (p) {
    return p.cat;
  }).filter(function (c, i, a) {
    return a.indexOf(c) === i;
  }),
);
$("chips").innerHTML = cats
  .map(function (c) {
    return (
      '<button class="chip" aria-pressed="' +
      (c === "All") +
      '" data-c="' +
      c +
      '">' +
      c +
      "</button>"
    );
  })
  .join("");
function render() {
  var q = $("q").value.trim().toLowerCase();
  var list = PROJECTS.filter(function (p) {
    return (
      (cat === "All" || p.cat === cat) &&
      (p.name + " " + p.desc + " " + p.tech.join(" "))
        .toLowerCase()
        .indexOf(q) > -1
    );
  });
  $("grid").innerHTML = list
    .map(function (p) {
      return (
        '<article class="card"><span class="cat">' +
        p.cat +
        "</span><h3>" +
        p.name +
        "</h3><p>" +
        p.desc +
        '</p><div class="tech">' +
        p.tech
          .map(function (t) {
            return "<span>" + t + "</span>";
          })
          .join("") +
        '</div><div class="meta"><span>~' +
        p.days +
        ' days</span><span class="price">' +
        peso(p.price) +
        '</span></div><div class="row"><button class="btn" data-open="' +
        p.id +
        '">Details</button><button class="btn fill" data-open="' +
        p.id +
        '" data-avail="1">Avail</button></div></article>'
      );
    })
    .join("");
  $("empty").hidden = list.length > 0;
}
$("chips").addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b) return;
  cat = b.dataset.c;
  [].forEach.call($("chips").children, function (x) {
    x.setAttribute("aria-pressed", x === b);
  });
  render();
});
$("q").addEventListener("input", render);
$("grid").addEventListener("click", function (e) {
  var b = e.target.closest("[data-open]");
  if (!b) return;
  cur = PROJECTS.filter(function (p) {
    return p.id === b.dataset.open;
  })[0];
  $("dt").textContent = cur.name;
  $("dd").textContent = cur.desc;
  $("df").innerHTML = cur.features
    .map(function (f) {
      return "<li>" + f + "</li>";
    })
    .join("");
  $("dm").textContent = "About " + cur.days + " days";
  $("dp").textContent = peso(cur.price);
  $("msg").textContent = "";
  $("dlg").showModal();
  if (b.dataset.avail) $("form").name.focus();
});
$("close").onclick = function () {
  $("dlg").close();
};
$("dlg").addEventListener("click", function (e) {
  if (e.target === $("dlg")) $("dlg").close();
});
$("form").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = e.target;
  var text = [
    "Hi Rald! I want to avail: " + cur.name + " (" + peso(cur.price) + ")",
    "Name: " + f.name.value.trim(),
    f.contact.value.trim() ? "Contact: " + f.contact.value.trim() : "",
    f.notes.value.trim() ? "Notes: " + f.notes.value.trim() : "",
  ]
    .filter(Boolean)
    .join("\n");
  var url = MESSENGER + "?text=" + encodeURIComponent(text);
  var win = window.open(url, "_blank", "noopener");
  if (navigator.clipboard)
    navigator.clipboard.writeText(text).catch(function () {});
  var msg = $("msg");
  msg.textContent = win
    ? "Messenger is opening. If the message box is empty, just paste (Ctrl+V) \u2013 your request is already copied."
    : "";
  if (!win) {
    msg.innerHTML =
      'Tap to continue: <a href="' +
      url +
      '" target="_blank" rel="noopener" style="color:#e9d8ff">Open Messenger</a>';
  }
});
render();
