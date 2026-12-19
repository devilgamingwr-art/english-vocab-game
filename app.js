/* ============================================================
   تحدّي الكلمات — منطق اللعبة
   ============================================================
   مفيش أي إعداد محتاج تغييره هنا. الكلمات في ملف words.js
   ============================================================ */

(function () {
  "use strict";

  var QUESTIONS_PER_ROUND = 15;   // عدد أسئلة الجولة
  var QUESTION_MS = 10000;        // مدة السؤال بالمللي ثانية
  var MIN_POINTS = 40;            // أقل نقاط للسؤال الصح (لو جاوبت في آخر لحظة)
  var SPEED_POINTS = 60;          // أقصى زيادة على السرعة
  var ADVANCE_OK_MS = 850;        // مدة عرض التغذية الراجعة للإجابة الصح
  var ADVANCE_BAD_MS = 1600;      // مدة عرض الإجابة الصح بعد الغلط

  var el = {
    start: document.getElementById("screen-start"),
    play: document.getElementById("screen-play"),
    end: document.getElementById("screen-end"),
    btnStart: document.getElementById("btn-start"),
    btnReplay: document.getElementById("btn-replay"),
    qIndex: document.getElementById("q-index"),
    qTotal: document.getElementById("q-total"),
    scoreValue: document.getElementById("score-value"),
    timerFill: document.getElementById("timer-fill"),
    timerNum: document.getElementById("timer-num"),
    word: document.getElementById("word"),
    answers: document.getElementById("answers"),
    feedback: document.getElementById("feedback"),
    endScore: document.getElementById("end-score"),
    endCorrect: document.getElementById("end-correct"),
    endTotal: document.getElementById("end-total"),
    endMessage: document.getElementById("end-message")
  };

  var state = {
    round: [],
    index: 0,
    score: 0,
    correct: 0,
    locked: true,
    rafId: 0,
    startedAt: 0,
    advanceTimer: 0
  };

  /* ---------------- أدوات مساعدة ---------------- */

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function showScreen(which) {
    el.start.classList.toggle("is-hidden", which !== "start");
    el.play.classList.toggle("is-hidden", which !== "play");
    el.end.classList.toggle("is-hidden", which !== "end");
    window.scrollTo(0, 0);
  }

  /* ---------------- تجهيز الجولة ---------------- */

  function bank() {
    var list = (window.WORD_BANK || []).filter(function (w) {
      return w && typeof w.en === "string" && typeof w.ar === "string" && w.en && w.ar;
    });
    return list;
  }

  function buildRound() {
    var all = bank();
    if (!all.length) return [];

    // نجمّع الكلمات حسب المستوى
    var levels = {};
    all.forEach(function (w) {
      var lv = w.level || 1;
      (levels[lv] = levels[lv] || []).push(w);
    });

    var levelKeys = Object.keys(levels).sort();
    var perLevel = Math.floor(QUESTIONS_PER_ROUND / levelKeys.length);
    var picked = [];

    levelKeys.forEach(function (key) {
      picked = picked.concat(shuffle(levels[key]).slice(0, perLevel));
    });

    // لو الجولة لسه ناقصة (مثلاً مستوى فيه كلمات قليلة) نكمّل من الباقي
    if (picked.length < QUESTIONS_PER_ROUND) {
      var used = picked.map(function (w) { return w.en; });
      var rest = shuffle(all.filter(function (w) { return used.indexOf(w.en) === -1; }));
      picked = picked.concat(rest.slice(0, QUESTIONS_PER_ROUND - picked.length));
    }

    var chosen = shuffle(picked).slice(0, Math.min(QUESTIONS_PER_ROUND, picked.length));

    return chosen.map(function (word) {
      var sameLevel = (levels[word.level || 1] || []).filter(function (w) {
        return w.ar !== word.ar;
      });
      var others = shuffle(sameLevel).slice(0, 3).map(function (w) { return w.ar; });

      if (others.length < 3) {
        var fallback = shuffle(all.filter(function (w) {
          return w.ar !== word.ar && others.indexOf(w.ar) === -1;
        }));
        fallback.slice(0, 3 - others.length).forEach(function (w) { others.push(w.ar); });
      }

      return {
        en: word.en,
        ar: word.ar,
        choices: shuffle([word.ar].concat(others))
      };
    });
  }

  /* ---------------- اللعب ---------------- */

  function startRound() {
    var round = buildRound();

    if (!round.length) {
      el.feedback.textContent = "مفيش كلمات في بنك الكلمات.";
      return;
    }

    state.round = round;
    state.index = 0;
    state.score = 0;
    state.correct = 0;

    el.qTotal.textContent = String(round.length);
    el.endTotal.textContent = String(round.length);
    el.scoreValue.textContent = "0";

    showScreen("play");
    renderQuestion();
  }

  function renderQuestion() {
    var q = state.round[state.index];
    if (!q) return endRound();

    state.locked = true;
    el.qIndex.textContent = String(state.index + 1);
    el.feedback.textContent = "";
    el.feedback.className = "feedback";

    el.word.textContent = q.en;
    fitWord();

    el.answers.textContent = "";
    q.choices.forEach(function (choice) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "answer";
      btn.setAttribute("data-value", choice);
      btn.textContent = choice;
      btn.addEventListener("click", function () { choose(choice); });
      el.answers.appendChild(btn);
    });

    startTimer();
  }

  // تصغير حجم الكلمة الطويلة لو مش داخلة في السطر
  function fitWord() {
    var node = el.word;
    var size = parseFloat(window.getComputedStyle(node).fontSize) || 36;
    var guard = 0;
    node.style.fontSize = "";
    while (node.scrollWidth > node.clientWidth + 1 && size > 18 && guard < 24) {
      size -= 2;
      node.style.fontSize = size + "px";
      guard++;
    }
  }

  function startTimer() {
    cancelAnimationFrame(state.rafId);
    state.startedAt = performance.now();
    state.locked = false;
    tick();
  }

  function tick() {
    var left = QUESTION_MS - (performance.now() - state.startedAt);
    if (left < 0) left = 0;

    var frac = left / QUESTION_MS;
    el.timerFill.style.transform = "scaleX(" + frac.toFixed(4) + ")";
    el.timerNum.textContent = String(Math.ceil(left / 1000));

    var low = left <= 3000;
    el.timerFill.classList.toggle("is-low", low);
    el.timerNum.classList.toggle("is-low", low);

    if (left <= 0) {
      choose(null);
      return;
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function choose(value) {
    if (state.locked) return;
    state.locked = true;
    cancelAnimationFrame(state.rafId);

    var q = state.round[state.index];
    var left = Math.max(0, QUESTION_MS - (performance.now() - state.startedAt));
    var isRight = value !== null && value === q.ar;
    var points = 0;

    if (isRight) {
      points = MIN_POINTS + Math.round(SPEED_POINTS * (left / QUESTION_MS));
      state.score += points;
      state.correct += 1;
      el.scoreValue.textContent = String(state.score);
    }

    revealAnswers(q, value, isRight);

    if (isRight) {
      el.feedback.textContent = "إجابة صح · +" + points + " نقطة";
      el.feedback.className = "feedback is-correct";
    } else if (value === null) {
      el.feedback.textContent = "الوقت خلص · الإجابة الصح: " + q.ar;
      el.feedback.className = "feedback is-wrong";
    } else {
      el.feedback.textContent = "غلط · الإجابة الصح: " + q.ar;
      el.feedback.className = "feedback is-wrong";
    }

    el.timerFill.style.transform = "scaleX(" + (left / QUESTION_MS).toFixed(4) + ")";

    clearTimeout(state.advanceTimer);
    state.advanceTimer = setTimeout(function () {
      state.index += 1;
      if (state.index >= state.round.length) {
        endRound();
      } else {
        renderQuestion();
      }
    }, isRight ? ADVANCE_OK_MS : ADVANCE_BAD_MS);
  }

  function revealAnswers(q, value, isRight) {
    var buttons = el.answers.querySelectorAll(".answer");
    Array.prototype.forEach.call(buttons, function (btn) {
      var v = btn.getAttribute("data-value");
      btn.disabled = true;
      var mark = document.createElement("span");
      mark.className = "mark";

      if (v === q.ar) {
        btn.classList.add("is-correct");
        mark.textContent = "✓";
        btn.appendChild(mark);
      } else if (!isRight && v === value) {
        btn.classList.add("is-wrong");
        mark.textContent = "✕";
        btn.appendChild(mark);
      } else {
        btn.classList.add("is-dim");
      }
    });
  }

  /* ---------------- النتيجة ---------------- */

  function endRound() {
    var total = state.round.length;
    var ratio = total ? state.correct / total : 0;
    var message;

    if (ratio >= 0.93) {
      message = "ممتاز! مستواك في المفردات عالي جدًا. جرّب الجولة الجديدة وشوف هتجيب نفس النتيجة.";
    } else if (ratio >= 0.73) {
      message = "شغل حلو جدًا. فاضل كام كلمة وتوصل للتقييم الكامل.";
    } else if (ratio >= 0.5) {
      message = "كويس، نص الطريق. راجع الكلمات اللي غلطت فيها وجرّب تاني.";
    } else {
      message = "متقلقش، ده تدريب. جرّب تاني، وكل مرة هتتعرف على كلمات أكتر.";
    }

    el.endScore.textContent = String(state.score);
    el.endCorrect.textContent = String(state.correct);
    el.endMessage.textContent = message;
    el.timerFill.style.transform = "scaleX(1)";
    el.timerFill.classList.remove("is-low");
    el.timerNum.classList.remove("is-low");

    showScreen("end");
  }

  /* ---------------- التشغيل ---------------- */

  el.btnStart.addEventListener("click", startRound);
  el.btnReplay.addEventListener("click", startRound);

  showScreen("start");
})();
