document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a[href^='#']");

  function activeMenuOnScroll() {
    const scrollY = window.pageYOffset;

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("text-primary", "font-bold");
          link.classList.add("text-slate-600", "dark:text-slate-300");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("text-primary", "font-bold");
            link.classList.remove("text-slate-600", "dark:text-slate-300");
          }
        });
      }
    });
  }
  window.addEventListener("scroll", activeMenuOnScroll);

  const themeToggleBtn = document.getElementById("theme-toggle-button");
  const htmlTag = document.documentElement;

  if (
    localStorage.getItem("theme") === "dark" ||
    (!localStorage.getItem("theme") &&
      window.matchMedia("(prefers-color-scheme: dark)").matches)
  ) {
    htmlTag.classList.add("dark");
    themeToggleBtn.setAttribute("aria-pressed", "true");
  } else {
    htmlTag.classList.remove("dark");
    themeToggleBtn.setAttribute("aria-pressed", "false");
  }

  themeToggleBtn.addEventListener("click", () => {
    if (htmlTag.classList.contains("dark")) {
      htmlTag.classList.remove("dark");
      localStorage.setItem("theme", "light");
      themeToggleBtn.setAttribute("aria-pressed", "false");
    } else {
      htmlTag.classList.add("dark");
      localStorage.setItem("theme", "dark");
      themeToggleBtn.setAttribute("aria-pressed", "true");
    }
  });

  const filterBtns = document.querySelectorAll(".portfolio-filter");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((button) => {
        button.classList.remove(
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
        );
        button.classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300",
        );
        button.setAttribute("aria-pressed", "false");
      });

      btn.classList.add(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );
      btn.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
      );
      btn.setAttribute("aria-pressed", "true");

      const filterValue = btn.getAttribute("data-filter");

      portfolioItems.forEach((item) => {
        if (
          filterValue === "all" ||
          item.getAttribute("data-category") === filterValue
        ) {
          item.style.display = "block";

          setTimeout(() => (item.style.opacity = "1"), 50);
        } else {
          item.style.opacity = "0";
          item.style.display = "none";
        }
      });
    });
  });

  const carousel = document.getElementById("testimonials-carousel");
  const cards = document.querySelectorAll(".testimonial-card");
  const prevBtn = document.getElementById("prev-btn");
  const nextBtn = document.getElementById("next-btn");
  let currentIndex = 0;

  function getVisibleCardsCount() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  }

  function updateCarousel() {
    if (!carousel || cards.length === 0) return;

    const cardWidth = cards[0].getBoundingClientRect().width;
    const visibleCards = getVisibleCardsCount();
    const maxIndex = cards.length - visibleCards;

    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const isRTL =
      document.documentElement.dir === "rtl" || document.body.dir === "rtl";

    let moveAmount = currentIndex * cardWidth;

    if (isRTL) {
      carousel.style.transform = `translateX(${moveAmount}px)`;
    } else {
      carousel.style.transform = `translateX(${-moveAmount}px)`;
    }
  }

  if (nextBtn && prevBtn) {
    nextBtn.addEventListener("click", () => {
      const visibleCards = getVisibleCardsCount();
      const maxIndex = cards.length - visibleCards;

      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0;
      }
      updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
      } else {
        const visibleCards = getVisibleCardsCount();
        currentIndex = cards.length - visibleCards;
      }
      updateCarousel();
    });
  }

  window.addEventListener("resize", updateCarousel);

  updateCarousel();

  const settingsToggle = document.getElementById("settings-toggle");
  const settingsSidebar = document.getElementById("settings-sidebar");
  const closeSettings = document.getElementById("close-settings");
  const resetSettings = document.getElementById("reset-settings");

  if (settingsToggle && settingsSidebar) {
    settingsToggle.onclick = function (e) {
      e.stopPropagation();
      settingsSidebar.classList.toggle("translate-x-full");

      const isOpen = !settingsSidebar.classList.contains("translate-x-full");
      settingsToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      settingsSidebar.setAttribute("aria-hidden", isOpen ? "false" : "true");
    };
  }

  if (closeSettings && settingsSidebar) {
    closeSettings.onclick = function () {
      settingsSidebar.classList.add("translate-x-full");
      if (settingsToggle) {
        settingsToggle.setAttribute("aria-expanded", "false");
      }
    };
  }

  document.onclick = function (e) {
    if (settingsSidebar && settingsToggle) {
      if (
        !settingsSidebar.classList.contains("translate-x-full") &&
        !settingsSidebar.contains(e.target) &&
        !settingsToggle.contains(e.target)
      ) {
        settingsSidebar.classList.add("translate-x-full");
        settingsToggle.setAttribute("aria-expanded", "false");
      }
    }
  };

  const fontOptions = document.querySelectorAll(".font-option");
  const body = document.body;

  function setActiveFont(selectedFont) {
    body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");

    if (selectedFont === "alexandria") body.classList.add("font-alexandria");
    if (selectedFont === "tajawal") body.classList.add("font-tajawal");
    if (selectedFont === "cairo") body.classList.add("font-cairo");

    fontOptions.forEach((btn) => {
      const btnFont = btn.getAttribute("data-font");
      if (btnFont === selectedFont) {
        btn.classList.add("active", "border-primary", "ring-1", "ring-primary");
        btn.setAttribute("aria-checked", "true");
      } else {
        btn.classList.remove(
          "active",
          "border-primary",
          "ring-1",
          "ring-primary",
        );
        btn.setAttribute("aria-checked", "false");
      }
    });

    localStorage.setItem("preferred-font", selectedFont);
  }

  fontOptions.forEach((btn) => {
    btn.onclick = function () {
      const selectedFont = btn.getAttribute("data-font");
      setActiveFont(selectedFont);
    };
  });

  const colorsGrid = document.getElementById("theme-colors-grid");

  const colors = [
    { name: "blue", hex: "#00a3ff", isGradient: false },
    { name: "emerald", hex: "#05c46b", isGradient: false },
    {
      name: "gradient-pink",
      hex: "#ff5e62",
      isGradient: true,
      gradient: "linear-gradient(135deg, #ff9966 0%, #ff5e62 100%)",
    },
    { name: "purple", hex: "#7d5fff", isGradient: false },
    { name: "orange", hex: "#ff9f1a", isGradient: false },
    { name: "rose", hex: "#ff3f34", isGradient: false },
  ];

  function setActiveColor(colorHex, colorName) {
    document.documentElement.style.setProperty("--primary", colorHex);
    document.documentElement.style.setProperty("--color-primary", colorHex);

    const colorButtons = document.querySelectorAll(".color-btn");
    colorButtons.forEach((btn) => {
      if (btn.getAttribute("data-color-name") === colorName) {
        btn.classList.add(
          "ring-2",
          "ring-offset-2",
          "ring-amber-500",
          "dark:ring-offset-slate-900",
          "scale-110",
        );
      } else {
        btn.classList.remove(
          "ring-2",
          "ring-offset-2",
          "ring-amber-500",
          "dark:ring-offset-slate-900",
          "scale-110",
        );
      }
    });

    localStorage.setItem("preferred-color-hex", colorHex);
    localStorage.setItem("preferred-color-name", colorName);
  }

  if (colorsGrid) {
    colorsGrid.innerHTML = "";
    colors.forEach((color) => {
      const button = document.createElement("button");

      button.className = `color-btn w-10 h-10 rounded-full transition-all duration-300 hover:scale-110 cursor-pointer focus:outline-none border border-slate-200 dark:border-slate-800`;

      if (color.isGradient) {
        button.style.background = color.gradient;
      } else {
        button.style.backgroundColor = color.hex;
      }

      button.setAttribute("data-color-hex", color.hex);
      button.setAttribute("data-color-name", color.name);
      button.setAttribute("aria-label", `تغيير اللون إلى ${color.name}`);
      button.type = "button";

      button.onclick = function () {
        setActiveColor(color.hex, color.name);
      };

      colorsGrid.appendChild(button);
    });
  }
  if (resetSettings) {
    resetSettings.onclick = function () {
      localStorage.removeItem("preferred-font");
      localStorage.removeItem("preferred-color-hex");
      localStorage.removeItem("preferred-color-name");

      setActiveFont("tajawal");
      setActiveColor("#ff9f1a", "orange");
    };
  }

  const savedFont = localStorage.getItem("preferred-font") || "tajawal";
  const savedColorHex =
    localStorage.getItem("preferred-color-hex") || "#ff9f1a";
  const savedColorName =
    localStorage.getItem("preferred-color-name") || "orange";

  setActiveFont(savedFont);
  setActiveColor(savedColorHex, savedColorName);

  const scrollToTopBtn = document.getElementById("scroll-to-top");

  if (scrollToTopBtn) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 400) {
        scrollToTopBtn.classList.add("show");
      } else {
        scrollToTopBtn.classList.remove("show");
      }
    });

    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
});
