/* =============================================================
   app.js — builds the page and runs the animations.
   You don't need to change anything in here.
   ============================================================= */

(function () {
  "use strict";

  var C = window.CONTENT || CONTENT;

  /* ---------- 1. build the page from content.js ---------- */

  document.title = C.tabTitle;

  var digits = String(C.age).split("");

  var candleHTML = digits.map(function (d, i) {
    return '<div class="digit">' +
             '<span class="flame" style="animation-delay:' + (i * 0.5) + 's"></span>' +
             '<span class="stick" data-n="' + d + '"></span>' +
           '</div>';
  }).join("");

  var letterHTML = C.letter.paragraphs.map(function (t) {
    return "<p>" + t + "</p>";
  }).join("");

  document.getElementById("page").innerHTML =
    '<section class="hero">' +
      '<div class="age-mark">' + C.age + '</div>' +
      '<span class="time">' + C.hero.stamp + '</span>' +
      '<h1>' + C.hero.line1 + '<em>' + C.herName + '</em></h1>' +
      '<p class="sub">' + C.hero.intro + '</p>' +
      '<span class="cue">Scroll &darr;</span>' +
    '</section>' +

    '<section class="reveal">' +
      '<span class="time">' + C.photoStamp + '</span>' +
      '<figure class="print">' +
        '<span class="tape"></span>' +
        '<img src="' + C.photo + '" alt="' + C.yourName + ' and ' + C.herName + '">' +
        '<figcaption>' + C.photoCaption + '</figcaption>' +
      '</figure>' +
    '</section>' +

    '<section class="letter reveal">' +
      '<span class="time">' + C.letter.stamp + '</span>' +
      '<h2>' + C.letter.heading + '</h2>' +
      letterHTML +
      '<p class="signoff">' + C.letter.signoff + '<br>&mdash; ' + C.yourName + '</p>' +
    '</section>' +

    '<section class="wish reveal">' +
      '<span class="time">' + C.wish.stamp + '</span>' +
      '<h2>' + C.wish.heading + '</h2>' +
      '<p class="hint">' + C.wish.hint + '</p>' +
      '<button class="candle" id="candle" aria-label="Blow out the candles">' +
        '<div class="digits">' + candleHTML + '</div>' +
      '</button>' +
      '<p class="granted" id="granted">' + C.wish.granted + '</p>' +
    '</section>';

  document.getElementById("foot").innerHTML =
    C.footer + " &middot; " + new Date().getFullYear();

  /* ---------- 2. stars ---------- */

  var sky = document.getElementById("sky");
  var starHTML = "";
  for (var s = 0; s < 80; s++) {
    starHTML += '<span class="star" style="left:' + (Math.random() * 100) +
                "%;top:" + (Math.random() * 100) +
                "%;animation-delay:" + (Math.random() * 4).toFixed(2) +
                "s;opacity:" + (0.2 + Math.random() * 0.6).toFixed(2) + '"></span>';
  }
  sky.insertAdjacentHTML("beforeend", starHTML);

  /* ---------- 3. drifting petals ---------- */

  var petalHTML = "";
  for (var p = 0; p < 16; p++) {
    var size = 9 + Math.random() * 9;
    petalHTML += '<span class="petal" style="left:' + (Math.random() * 100) +
                 "vw;width:" + size.toFixed(1) + "px;height:" + size.toFixed(1) +
                 "px;animation-duration:" + (13 + Math.random() * 14).toFixed(1) +
                 "s;animation-delay:-" + (Math.random() * 22).toFixed(1) +
                 "s;opacity:" + (0.3 + Math.random() * 0.4).toFixed(2) + '"></span>';
  }
  document.getElementById("petals").innerHTML = petalHTML;

  /* ---------- 4. fade sections in as she scrolls ---------- */

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("seen");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  /* ---------- 5. blow out the candles + confetti ---------- */

  var candle  = document.getElementById("candle");
  var granted = document.getElementById("granted");
  var colors  = ["#FFD9A0", "#C9748A", "#F7A97B", "#FFF7F0", "#4A3061"];
  var done    = false;

  candle.addEventListener("click", function () {
    if (done) return;
    done = true;

    candle.classList.add("out");
    granted.classList.add("show");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    for (var i = 0; i < 80; i++) {
      makeConfetti(i);
    }
  });

  function makeConfetti(i) {
    var bit = document.createElement("span");
    bit.className = "bit";
    bit.style.left = (Math.random() * 100) + "vw";
    bit.style.background = colors[i % colors.length];
    document.body.appendChild(bit);

    var anim = bit.animate([
      { transform: "translateY(0) rotate(0deg)", opacity: 1 },
      { transform: "translateY(" + (window.innerHeight + 80) + "px) rotate(" +
                   (Math.random() * 900 - 450) + "deg)", opacity: 0.9 }
    ], {
      duration: 2600 + Math.random() * 2200,
      delay: Math.random() * 900,
      easing: "cubic-bezier(.25,.6,.5,1)"
    });

    anim.onfinish = function () { bit.remove(); };
  }
})();
