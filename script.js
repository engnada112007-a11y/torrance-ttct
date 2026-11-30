const welcomeBtn = document.getElementById("welcomeBtn");
const themeBtn = document.getElementById("themeBtn");
const welcomeMsg = document.getElementById("welcomeMsg");

const messages = [
  "أهلاً بكِ يا ندى في صفحة البحث الخاصة باختبارات تورانس للتفكير الإبداعي (TTCT)!",
  "مرحباً بالزوار! اكتشفوا كيف تقيس اختبارات تورانس الطلاقة والمرونة والأصالة والتفاصيل.",
  "نتمنى لكم قراءة ممتعة ومفيدة حول التفكير الإبداعي وتنمية المهارات."
];

let msgIndex = 0;

welcomeBtn.addEventListener("click", function () {
  welcomeMsg.textContent = messages[msgIndex];
  msgIndex = (msgIndex + 1) % messages.length;
  alert(welcomeMsg.textContent);
});

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("alt-theme");
  if (document.body.classList.contains("alt-theme")) {
    themeBtn.textContent = "العودة للون الأساسي";
  } else {
    themeBtn.textContent = "تغيير لون الخلفية";
  }
});
