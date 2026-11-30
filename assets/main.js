/* 一页 · 站点交互（无依赖） */
(function () {
  "use strict";

  var root = document.documentElement;
  var header = document.querySelector(".site-header");
  var themeToggle = document.querySelector(".theme-toggle");
  var menuToggle = document.querySelector(".menu-toggle");
  var nav = document.querySelector(".site-nav");

  /* ---------- 主题 ---------- */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "切换到浅色模式" : "切换到深色模式"
      );
    }
  }

  var stored = null;
  try {
    stored = localStorage.getItem("yiyue-theme");
  } catch (err) {
    stored = null;
  }

  if (stored === "dark" || stored === "light") {
    applyTheme(stored);
  } else {
    applyTheme(
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
    );
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("yiyue-theme", next);
      } catch (err) {
        /* 忽略隐私模式下的存储失败 */
      }
    });
  }

  /* ---------- 移动端菜单 ---------- */
  function closeMenu() {
    if (!header) return;
    header.classList.remove("nav-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && header) {
    menuToggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    if (nav) {
      nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) closeMenu();
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (event) {
      if (!header.classList.contains("nav-open")) return;
      if (!header.contains(event.target)) closeMenu();
    });
  }

  /* ---------- 顶栏滚动态 ---------- */
  function onScroll() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 入场动画 ---------- */
  var revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- 标签筛选 ---------- */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var cards = document.querySelectorAll("[data-tags]");
  var filterCount = document.querySelector(".filter-count");

  function applyFilter(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(/\s+/);
      var match = filter === "all" || tags.indexOf(filter) !== -1;
      card.classList.toggle("is-hidden", !match);
      if (match) shown += 1;
    });

    if (filterCount) {
      filterCount.textContent = shown + " 篇";
    }
  }

  if (filterButtons.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        filterButtons.forEach(function (item) {
          item.classList.remove("is-active");
          item.setAttribute("aria-pressed", "false");
        });
        button.classList.add("is-active");
        button.setAttribute("aria-pressed", "true");
        applyFilter(button.getAttribute("data-filter") || "all");
      });
    });

    applyFilter("all");
  }

  /* ---------- 阅读进度 ---------- */
  var progress = document.querySelector(".progress-bar");
  var article = document.querySelector(".article-body");

  function updateProgress() {
    if (!progress || !article) return;
    var rect = article.getBoundingClientRect();
    var total = rect.height - window.innerHeight * 0.55;
    var passed = -rect.top + window.innerHeight * 0.22;
    var ratio = total > 0 ? passed / total : 0;
    ratio = Math.max(0, Math.min(1, ratio));
    progress.style.width = (ratio * 100).toFixed(2) + "%";
  }

  if (progress && article) {
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }

  /* ---------- 复制链接 ---------- */
  var shareButton = document.querySelector(".share-btn");
  if (shareButton) {
    shareButton.addEventListener("click", function () {
      var label = shareButton.querySelector(".share-label");
      var done = function () {
        if (!label) return;
        var original = label.textContent;
        label.textContent = "链接已复制";
        window.setTimeout(function () {
          label.textContent = original;
        }, 1800);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(done).catch(function () {
          window.prompt("复制文章链接：", window.location.href);
        });
      } else {
        window.prompt("复制文章链接：", window.location.href);
      }
    });
  }

  /* ---------- 年份 ---------- */
  document.querySelectorAll("[data-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });
})();
