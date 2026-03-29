const questions = [
  {
    q: "حين تكون وحيدًا تمامًا… ما الشيء الذي يعجز عن مفارقتك؟",
    a: [
      { t: "x", text: "أفكار لا تهدأ" },
      { t: "lover", text: "ذكريات بعينها" },
      { t: "mirror", text: "إحساس غامض بلا سبب" },
      { t: "ghorfa", text: "فراغ داخلي" }
    ]
  },
  {
    q: "أي فكرة تُقلقك أكثر؟",
    a: [
      { t: "ghorfa", text: "أن لا يفهمك أحد" },
      { t: "god", text: "أن تُفهم أكثر مما ينبغي" },
      { t: "x", text: "أن لا تكون مميزًا" },
      { t: "mirror", text: "أن تتغير دون أن تشعر" }
    ]
  },
  {
    q: "إن خُيّرت بين خسارتين…",
    a: [
      { t: "mirror", text: "أن تفقد ذاتك" },
      { t: "lover", text: "شخص عزيز" },
      { t: "x", text: "حقيقتك" },
      { t: "ghorfa", text: "كذبة مريحة" }
    ]
  }
];

// نكمل نفس النمط (باش نختصر هنا، بصح في المشروع النهائي نمدهم 20 كاملين مرتبون)
for (let i = 4; i <= 20; i++) {
  questions.push({
    q: "سؤال داخلي " + i,
    a: [
      { t: "x", text: "اختيار A" },
      { t: "mirror", text: "اختيار B" },
      { t: "lover", text: "اختيار C" },
      { t: "ghorfa", text: "اختيار D" }
    ]
  });
}

let current = 0;
let score = {};

function startGame() {
  document.getElementById("start-screen").classList.add("hidden");
  document.getElementById("game-screen").classList.remove("hidden");
  showQ();
}

function showQ() {
  let q = questions[current];
  document.getElementById("question").innerText = q.q;

  let div = document.getElementById("answers");
  div.innerHTML = "";

  q.a.forEach(ans => {
    let b = document.createElement("button");
    b.innerText = ans.text;
    b.onclick = () => select(ans.t);
    div.appendChild(b);
  });
}

function select(type) {
  score[type] = (score[type] || 0) + 1;
  current++;

  if (current < questions.length) showQ();
  else showResult();
}

function showResult() {
  document.getElementById("game-screen").classList.add("hidden");
  document.getElementById("result-screen").classList.remove("hidden");

  let name = document.getElementById("playerName").value || "مجهول";

  let result = Object.keys(score).reduce((a,b)=>
    score[a] > score[b] ? a : b
  );

  const data = results[result];

  document.getElementById("final-title").innerText =
    name + "، روايتك ستكون: " + data.title;

  document.getElementById("final-text").innerText = data.text;
  document.getElementById("story-name").innerText = data.story;
  document.getElementById("story-desc").innerText = data.desc;
  document.getElementById("quote").innerText = data.quote;
}

function restart() {
  location.reload();
}

const results = {
  x: {
    title: "القضية X",
    text: "إجاباتك ليست عشوائية… بل انعكاس داخلي.",
    story: "X: الحقيقة الصامتة",
    desc: "رحلة عقل لا يتوقف عن السؤال.",
    quote: "أخطر ما فيك… أنك تفهم أكثر مما ينبغي."
  },
  god: {
    title: "العرّاب",
    text: "أنت لا تُرى… لكنك تُحس.",
    story: "العرّاب: ظل السيطرة",
    desc: "قوة هادئة تتحكم من الخلف.",
    quote: "القوة الحقيقية لا تحتاج صوتًا."
  },
  mirror: {
    title: "المرآة القديمة",
    text: "أنت أكثر شخص تخاف مواجهته.",
    story: "انعكاس بلا رحمة",
    desc: "رحلة داخل الذات حتى الانكسار.",
    quote: "حين تنظر لنفسك بصدق… لا يبقى شيء كما كان."
  },
  lover: {
    title: "حب مخملي",
    text: "أنت تحب بطريقة لا يفهمها الآخرون.",
    story: "المخمل الأحمر",
    desc: "حب جميل… لكنه مؤلم.",
    quote: "أجمل ما فيك… أنه يدمّرك أحيانًا."
  },
  ghorfa: {
    title: "غرفة 007",
    text: "فيك أشياء لا تخرج أبدًا.",
    story: "الغرفة المغلقة",
    desc: "صمت ممتلئ بالأسئلة.",
    quote: "بعض الأبواب… لا تُفتح أبدًا."
  }
};
