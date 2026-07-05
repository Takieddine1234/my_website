const question = document.getElementById("question");
const gif = document.getElementById("gif");
const yesBtn = document.getElementById("yes-btn");
const noBtn = document.getElementById("no-btn");

const noMessages = [
  "متأكد؟ 🥺",
  "خممي شوي برك 😢",
  "انعلي الشيطان😭",
  "علاه 💔",
  "احكميني مالا  😂",
];

let noClickCount = 0;

// يجعل زر "لا" يهرب عند محاولة الوصول إليه (فأرة أو لمس)
function moveNoButton() {
  const rect = noBtn.getBoundingClientRect();
  const maxX = window.innerWidth - rect.width - 10;
  const maxY = window.innerHeight - rect.height - 10;

  const randomX = Math.max(10, Math.floor(Math.random() * maxX));
  const randomY = Math.max(10, Math.floor(Math.random() * maxY));

  noBtn.style.left = `${randomX}px`;
  noBtn.style.top = `${randomY}px`;

  // رسالة مضحكة تتغيّر كل ما حاول يمسكه
  question.textContent = noMessages[noClickCount % noMessages.length];
  noClickCount++;
}

yesBtn.addEventListener("click", () => {
  question.textContent = "مام انا توحشتك  😂😍";
  gif.src = "video_2026-07-05_14-34-16.mp4";
  noBtn.style.display = "none";
  yesBtn.style.margin = "0 auto";
});

// دعم الفأرة على الحاسوب
noBtn.addEventListener("mouseover", moveNoButton);

// دعم اللمس على الجوال (mouseover لا يعمل باللمس)
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
});
