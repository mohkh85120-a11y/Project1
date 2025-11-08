// فایل: child.js

// انتخاب عناصر
const titleInput = document.querySelector(".qoqo");
const cityInput = document.querySelector(".bobo");
const searchBtn = document.querySelector(".eoeo");
const jobList = document.createElement("div");
jobList.classList.add("job-list");
document.body.appendChild(jobList);

// آرایه‌ی نمونه از مشاغل
const jobs = [
  { title: "برنامه‌نویس فرانت‌اند", city: "تهران", company: "سبزلرن" },
  { title: "طراح UI/UX", city: "اصفهان", company: "نوآوران" },
  { title: "کارشناس شبکه", city: "مشهد", company: "پارس دیتا" },
  { title: "توسعه‌دهنده‌ی بک‌اند", city: "شیراز", company: "کدیاد" },
  { title: "برنامه‌نویس React", city: "تهران", company: "راکت" },
];

// رویداد کلیک روی دکمه جستجو
searchBtn.addEventListener("click", () => {
  const titleValue = titleInput.value.trim();
  const cityValue = cityInput.value.trim();
  jobList.innerHTML = ""; // پاک‌سازی نتایج قبلی

  // فیلتر مشاغل براساس ورودی‌ها
  const filteredJobs = jobs.filter((job) => {
    return (
      (titleValue === "" || job.title.includes(titleValue)) &&
      (cityValue === "" || job.city.includes(cityValue))
    );
  });

  // نمایش نتایج
  if (filteredJobs.length > 0) {
    filteredJobs.forEach((job) => {
      const jobItem = document.createElement("div");
      jobItem.classList.add("job-item");
jobItem.innerHTML = `
  <h3>${job.title}</h3>
  <p>شهر: ${job.city}</p>
  <p>شرکت: ${job.company}</p>`
;
      jobList.appendChild(jobItem);
    });
  } else {
    jobList.innerHTML = "<p>هیچ شغلی مطابق جستجوی شما یافت نشد.</p>";
  }
});