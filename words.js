/* ============================================================
   بنك الكلمات — ده الملف الوحيد اللي محتاج تعدّله.
   ============================================================
   كل كلمة بتتكتب في سطر بالشكل ده:

       { en: "book", ar: "كتاب", level: 1 },

   en    = الكلمة بالإنجليزي
   ar    = المعنى بالعربي (اللي الطالب هيشوفه في الاختيارات)
   level = 1 سهل · 2 متوسط · 3 أصعب

   ملاحظات مهمة:
   - كل كلمة لازم يكون لها معنى مختلف عن كل الكلمات التانية
     (مفيش كلمتين بنفس المعنى العربي)، عشان مايبقاش فيه
     اختيارين صح في نفس السؤال.
   - الكومة (الفاصلة) بعد كل سطر ضرورية، ما عدا آخر كلمة.
   - اللعبة بتختار 15 كلمة عشوائية من اللي هنا، فكل ما تحط
     كلمات أكتر كل ما الأسئلة تختلف كل مرة.
   ============================================================ */

window.WORD_BANK = [
  /* ---------- مستوى 1: سهل ---------- */
  { en: "book", ar: "كتاب", level: 1 },
  { en: "water", ar: "ماء", level: 1 },
  { en: "school", ar: "مدرسة", level: 1 },
  { en: "teacher", ar: "مدرس", level: 1 },
  { en: "friend", ar: "صديق", level: 1 },
  { en: "house", ar: "منزل", level: 1 },
  { en: "window", ar: "شباك", level: 1 },
  { en: "bread", ar: "خبز", level: 1 },
  { en: "milk", ar: "حليب", level: 1 },
  { en: "door", ar: "باب", level: 1 },
  { en: "table", ar: "طاولة", level: 1 },
  { en: "chair", ar: "كرسي", level: 1 },
  { en: "pen", ar: "قلم", level: 1 },
  { en: "bag", ar: "شنطة", level: 1 },
  { en: "family", ar: "أسرة", level: 1 },
  { en: "morning", ar: "صباح", level: 1 },
  { en: "night", ar: "ليل", level: 1 },
  { en: "garden", ar: "حديقة", level: 1 },
  { en: "tree", ar: "شجرة", level: 1 },
  { en: "car", ar: "عربية", level: 1 },

  /* ---------- مستوى 2: متوسط ---------- */
  { en: "arrive", ar: "يصل", level: 2 },
  { en: "borrow", ar: "يستعير", level: 2 },
  { en: "choose", ar: "يختار", level: 2 },
  { en: "explain", ar: "يشرح", level: 2 },
  { en: "invite", ar: "يدعو", level: 2 },
  { en: "prepare", ar: "يجهّز", level: 2 },
  { en: "remember", ar: "يتذكر", level: 2 },
  { en: "discover", ar: "يكتشف", level: 2 },
  { en: "protect", ar: "يحمي", level: 2 },
  { en: "repair", ar: "يصلّح", level: 2 },
  { en: "improve", ar: "يحسّن", level: 2 },
  { en: "deliver", ar: "يسلّم", level: 2 },
  { en: "compare", ar: "يقارن", level: 2 },
  { en: "decide", ar: "يقرر", level: 2 },
  { en: "collect", ar: "يجمع", level: 2 },
  { en: "believe", ar: "يصدّق", level: 2 },
  { en: "describe", ar: "يوصف", level: 2 },
  { en: "answer", ar: "يجاوب", level: 2 },
  { en: "repeat", ar: "يكرر", level: 2 },
  { en: "practise", ar: "يتمرن", level: 2 },

  /* ---------- مستوى 3: أصعب ---------- */
  { en: "ancient", ar: "قديم جدًا", level: 3 },
  { en: "enormous", ar: "ضخم", level: 3 },
  { en: "generous", ar: "كريم", level: 3 },
  { en: "curious", ar: "فضولي", level: 3 },
  { en: "honest", ar: "صادق", level: 3 },
  { en: "dangerous", ar: "خطير", level: 3 },
  { en: "comfortable", ar: "مريح", level: 3 },
  { en: "crowded", ar: "مزدحم", level: 3 },
  { en: "quiet", ar: "هادئ", level: 3 },
  { en: "brave", ar: "شجاع", level: 3 },
  { en: "patient", ar: "صبور", level: 3 },
  { en: "journey", ar: "رحلة", level: 3 },
  { en: "weather", ar: "طقس", level: 3 },
  { en: "advice", ar: "نصيحة", level: 3 },
  { en: "knowledge", ar: "معرفة", level: 3 },
  { en: "freedom", ar: "حرية", level: 3 },
  { en: "pollution", ar: "تلوث", level: 3 },
  { en: "neighbour", ar: "جار", level: 3 },
  { en: "equipment", ar: "معدات", level: 3 },
  { en: "opportunity", ar: "فرصة", level: 3 }
];
