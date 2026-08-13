/* =============================================================
   app.js — builds the page and runs the animations.
   You don't need to change anything in here.
   ============================================================= */

(function () {
  "use strict";

  var C = CONTENT;

  /* anime.js is optional. If the CDN is unreachable (or the visitor
     has "reduce motion" turned on) the page falls back to plain CSS
     and everything still shows up. */
  var A       = window.anime;
  var calm    = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var useAnime = !!(A && A.animate) && !calm;

  if (useAnime) document.body.classList.add("js-anim");

  function rand(min, max) { return min + Math.random() * (max - min); }

  /* ---------- 1. build the page from content.js ---------- */

  document.title = C.tabTitle;

  /* split a sentence into word spans so they can stagger in */
  function words(text, cls) {
    return text.split(" ").map(function (w) {
      return '<span class="' + cls + '">' + w + "</span>";
    }).join(" ");
  }

  var candleHTML = String(C.age).split("").map(function (d, i) {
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
      '<div class="age-mark anim-in">' + C.age + '</div>' +
      '<span class="time anim-in">' + C.hero.stamp + '</span>' +
      '<h1>' + words(C.hero.line1, "word anim-in") +
        '<em class="anim-in">' + C.herName + '</em></h1>' +
      '<p class="sub anim-in">' + C.hero.intro + '</p>' +
      '<span class="cue anim-in">Scroll &darr;</span>' +
    '</section>' +

    '<section class="reveal" id="photoSection">' +
      '<span class="time">' + C.photoStamp + '</span>' +
      '<div class="print-wrap">' +
        '<figure class="print">' +
          '<span class="tape"></span>' +
          '<img src="' + C.photo + '" alt="' + C.yourName + ' and ' + C.herName + '">' +
          '<figcaption>' + C.photoCaption + '</figcaption>' +
        '</figure>' +
      '</div>' +
    '</section>' +

    '<section class="letter reveal" id="letterSection">' +
      '<span class="time">' + C.letter.stamp + '</span>' +
      '<h2>' + words(C.letter.heading, "lw") + '</h2>' +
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

  var starHTML = "";
  for (var s = 0; s < 80; s++) {
    starHTML += '<span class="star" style="left:' + rand(0, 100) +
                "%;top:" + rand(0, 100) +
                "%;animation-delay:" + rand(0, 4).toFixed(2) +
                "s;opacity:" + rand(0.2, 0.8).toFixed(2) + '"></span>';
  }
  document.getElementById("sky").insertAdjacentHTML("beforeend", starHTML);

  /* ---------- 3. drifting petals ---------- */

  var petalHTML = "";
  for (var p = 0; p < 16; p++) {
    var size = rand(9, 18);
    petalHTML += '<span class="petal" style="left:' + rand(0, 100) +
                 "vw;width:" + size.toFixed(1) + "px;height:" + size.toFixed(1) +
                 "px;animation-duration:" + rand(13, 27).toFixed(1) +
                 "s;animation-delay:-" + rand(0, 22).toFixed(1) +
                 "s;opacity:" + rand(0.3, 0.7).toFixed(2) + '"></span>';
  }
  document.getElementById("petals").innerHTML = petalHTML;

  /* ---------- 4. the opening sequence (anime.js) ---------- */

  if (useAnime) {
    A.createTimeline({ defaults: { ease: "out(3)" } })
      .add(".age-mark",   { opacity: [0, 1], scale: [0.86, 1], duration: 2200 })
      .add(".hero .time", { opacity: [0, 0.6], y: [14, 0], duration: 900 }, 200)
      .add(".hero h1 .word, .hero h1 em", {
             opacity: [0, 1],
             y: [40, 0],
             duration: 1100,
             delay: A.stagger(90)
           }, 350)
      .add(".hero .sub",  { opacity: [0, 0.78], y: [18, 0], duration: 1000 }, "-=400")
      .add(".hero .cue",  { opacity: [0, 0.5], duration: 900 }, "-=200");
  }

  /* ---------- 5. fade sections in as she scrolls ---------- */

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("seen");
      io.unobserve(e.target);

      if (!useAnime) return;

      /* the photo settles into place like it was just set down */
      if (e.target.id === "photoSection") {
        A.animate(".print-wrap", {
          opacity: [0, 1],
          scale:   [0.9, 1],
          rotate:  [6, 0],
          y:       [30, 0],
          duration: 1400,
          ease: "out(4)"
        });
      }

      /* the letter's opening line arrives a word at a time */
      if (e.target.id === "letterSection") {
        A.animate(".lw", {
          opacity: [0, 1],
          y: [22, 0],
          duration: 900,
          delay: A.stagger(45),
          ease: "out(3)"
        });
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  /* ---------- 6. blow out the candles ---------- */

  var candle  = document.getElementById("candle");
  var granted = document.getElementById("granted");
  var colors  = ["#FFD9A0", "#C9748A", "#F7A97B", "#FFF7F0", "#4A3061", "#E8798C"];
  var done    = false;

  candle.addEventListener("click", function () {
    if (done) return;
    done = true;

    candle.classList.add("out");
    granted.classList.add("show");

    if (calm) return;

    /* two puffs of smoke lifting off the wicks */
    if (useAnime) {
      document.querySelectorAll(".digit").forEach(function (d) {
        var box = d.getBoundingClientRect();
        smoke(box.left + box.width / 2, box.top + 8);
      });
    }

    var c = candle.getBoundingClientRect();
    burst(c.left + c.width / 2, c.top + 10);
  });

  /* confetti bursting up out of the candles, then falling */
  function burst(x, y) {
    var bits = [];

    for (var i = 0; i < 90; i++) {
      var bit = document.createElement("span");
      bit.className = "bit";
      bit.style.left = x + "px";
      bit.style.top  = y + "px";
      bit.style.background = colors[i % colors.length];
      bit.style.width  = rand(6, 11).toFixed(1) + "px";
      bit.style.height = rand(9, 16).toFixed(1) + "px";
      document.body.appendChild(bit);
      bits.push(bit);
    }

    if (!useAnime) { fallback(bits); return; }

    try {
      A.animate(bits, {
        x: function () { return rand(-260, 260); },
        y: [
          { to: function () { return rand(-340, -140); }, duration: 620, ease: "out(3)" },
          { to: function () { return window.innerHeight; }, duration: 1900, ease: "in(2)" }
        ],
        rotate:  function () { return rand(-720, 720); },
        opacity: [{ to: 1, duration: 60 }, { to: 0, duration: 700, delay: 1500 }],
        duration: 2520,
        delay: A.stagger(6),
        onComplete: function () {
          bits.forEach(function (b) { b.remove(); });
        }
      });
    } catch (err) {
      fallback(bits);
    }
  }

  /* a wisp of smoke off a blown-out wick */
  function smoke(x, y) {
    var puff = document.createElement("span");
    puff.className = "puff";
    puff.style.left = x + "px";
    puff.style.top  = y + "px";
    document.body.appendChild(puff);

    A.animate(puff, {
      y:       [0, -70],
      x:       [0, rand(-16, 16)],
      scale:   [0.5, 2.4],
      opacity: [{ to: 0.5, duration: 220 }, { to: 0, duration: 1300 }],
      duration: 1520,
      ease: "out(2)",
      onComplete: function () { puff.remove(); }
    });
  }

  /* plain-CSS confetti, used only if anime.js never loaded */
  function fallback(bits) {
    bits.forEach(function (bit) {
      bit.style.left = rand(0, 100) + "vw";
      bit.style.top  = "-20px";
      var a = bit.animate([
        { transform: "translateY(0) rotate(0deg)", opacity: 1 },
        { transform: "translateY(" + (window.innerHeight + 80) + "px) rotate(" +
                     rand(-450, 450) + "deg)", opacity: 0.9 }
      ], {
        duration: rand(2600, 4800),
        delay: rand(0, 900),
        easing: "cubic-bezier(.25,.6,.5,1)"
      });
      a.onfinish = function () { bit.remove(); };
    });
  }
})();
