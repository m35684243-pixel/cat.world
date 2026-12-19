document.addEventListener("DOMContentLoaded", function () {

  // تغییر صفحه‌ها
  const pages = document.querySelectorAll(".page");
  const links = document.querySelectorAll("nav a[data-page]");

  function showPage(pageName) {
    pages.forEach(page => {
      page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageName + "-page");

    if (selectedPage) {
      selectedPage.classList.add("active");
    }
  }

  function navigate() {
    const pageName = location.hash.substring(1) || "home";
    showPage(pageName);
  }

  links.forEach(link => {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      const pageName = this.dataset.page;
      location.hash = pageName;
      showPage(pageName);
    });
  });

  window.addEventListener("hashchange", navigate);

  navigate();


  // تغییر تم روز و شب
  const themeToggle = document.getElementById("theme-toggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      document.body.classList.toggle("day-mode");

      if (document.body.classList.contains("day-mode")) {
        themeToggle.textContent = "🌙";
      } else {
        themeToggle.textContent = "☀️";
      }
    });
  }

});