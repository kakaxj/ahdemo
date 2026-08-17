/* ============================================================
   site.js —— 用原生 JS 复刻 Webflow 的几个交互行为
   包含：导航下拉、移动端菜单、吸顶导航、轮播、滚动动效、弹窗
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* ---------- 1. 下拉菜单 ---------- */
  function initDropdowns() {
    $$(".w-dropdown").forEach(function (dd) {
      var toggle = $(".w-dropdown-toggle", dd);
      var list = $(".w-dropdown-list", dd);
      if (!toggle || !list) return;

      var open = function () { list.classList.add("w--open"); toggle.classList.add("w--open"); };
      var close = function () { list.classList.remove("w--open"); toggle.classList.remove("w--open"); };

      if (dd.getAttribute("data-hover") === "1" && window.matchMedia("(hover:hover)").matches) {
        dd.addEventListener("mouseenter", open);
        dd.addEventListener("mouseleave", close);
      }
      toggle.addEventListener("click", function (e) {
        e.preventDefault();
        list.classList.contains("w--open") ? close() : open();
      });
      document.addEventListener("click", function (e) {
        if (!dd.contains(e.target)) close();
      });
      toggle.setAttribute("tabindex", "0");
      toggle.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle.click(); }
        if (e.key === "Escape") close();
      });
    });
  }

  /* ---------- 2. 移动端菜单 ---------- */
  function initNav() {
    $$(".w-nav").forEach(function (nav) {
      var btn = $(".w-nav-button", nav);
      var menu = $(".w-nav-menu", nav);
      if (!btn || !menu) return;
      btn.addEventListener("click", function () {
        var isOpen = btn.classList.toggle("w--open");
        if (isOpen) menu.setAttribute("data-nav-menu-open", "");
        else menu.removeAttribute("data-nav-menu-open");
      });
    });
  }

  /* ---------- 3. 滚动吸顶导航 ---------- */
  function initStickyNav() {
    var navbar = $("#stickyNav");
    if (!navbar) return;
    var threshold = navbar.offsetTop + 150;
    var onScroll = function () {
      navbar.classList.toggle("sticky", window.pageYOffset >= threshold);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 4. 轮播 ---------- */
  function Slider(root) {
    var mask = $(".w-slider-mask", root);
    if (!mask) return null;
    var slides = $$(".w-slide", mask);
    if (!slides.length) return null;

    var self = this;
    var duration = parseInt(root.getAttribute("data-duration"), 10) || 500;
    var delay = parseInt(root.getAttribute("data-delay"), 10) || 4000;
    var autoplay = root.getAttribute("data-autoplay") === "1";
    var infinite = root.getAttribute("data-infinite") === "1";
    var index = 0, timer = null, mode = "slide";

    // 一屏显示多张时（如缩略图条）必须按实际偏移位移，不能整屏翻页
    function multiVisible() {
      return slides.length > 1 && slides[0].offsetWidth < mask.clientWidth * 0.9;
    }

    function layout() {
      mode = (root.getAttribute("data-animation") === "cross" && !multiVisible())
        ? "cross" : "slide";
      if (mode === "cross") {
        // 用 grid 把所有 slide 叠在同一格：既能交叉淡入，又保留内容高度
        mask.style.display = "grid";
        slides.forEach(function (s) {
          s.style.gridArea = "1 / 1";
          s.style.transform = "none";
        });
      } else {
        mask.style.display = "";
        slides.forEach(function (s) {
          s.style.gridArea = "";
          s.style.opacity = 1;
        });
      }
    }

    slides.forEach(function (s) {
      s.style.transition = "opacity " + duration + "ms ease, transform " + duration + "ms ease";
    });
    layout();

    // 圆点导航
    var navEl = $(".w-slider-nav", root);
    var dots = [];
    if (navEl) {
      navEl.innerHTML = "";
      slides.forEach(function (s, i) {
        var d = document.createElement("div");
        d.className = "w-slider-dot" + (i === 0 ? " w-active" : "");
        d.setAttribute("role", "button");
        d.setAttribute("tabindex", "0");
        d.setAttribute("aria-label", "第 " + (i + 1) + " 张");
        d.addEventListener("click", function () { self.go(i); });
        navEl.appendChild(d);
        dots.push(d);
      });
    }

    this.count = slides.length;
    this.root = root;
    this.onChange = null;

    this.render = function () {
      var shift = 0;
      if (mode !== "cross") {
        var base = slides[0].offsetLeft;
        var last = slides[slides.length - 1];
        var maxShift = Math.max(0, (last.offsetLeft + last.offsetWidth - base) - mask.clientWidth);
        shift = Math.min(slides[index].offsetLeft - base, maxShift);
      }
      slides.forEach(function (s, i) {
        if (mode === "cross") {
          s.style.opacity = i === index ? 1 : 0;
          s.style.zIndex = i === index ? 2 : 1;
        } else {
          s.style.transform = "translateX(" + (-shift) + "px)";
        }
        s.classList.toggle("w--current", i === index);
      });
      dots.forEach(function (d, i) { d.classList.toggle("w-active", i === index); });
      if (self.onChange) self.onChange(index);
    };

    this.go = function (i) {
      if (infinite) index = (i + slides.length) % slides.length;
      else index = Math.max(0, Math.min(slides.length - 1, i));
      self.render();
      restart();
    };
    this.next = function () { self.go(index + 1); };
    this.prev = function () { self.go(index - 1); };
    this.current = function () { return index; };

    function restart() {
      if (!autoplay || slides.length < 2) return;
      clearInterval(timer);
      timer = setInterval(self.next, delay);
    }

    var left = $(".w-slider-arrow-left", root);
    var right = $(".w-slider-arrow-right", root);
    if (left) left.addEventListener("click", function (e) { e.preventDefault(); self.prev(); });
    if (right) right.addEventListener("click", function (e) { e.preventDefault(); self.next(); });

    root.addEventListener("mouseenter", function () { clearInterval(timer); });
    root.addEventListener("mouseleave", restart);

    // 触摸滑动
    var startX = null;
    mask.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    mask.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) (dx < 0 ? self.next : self.prev)();
      startX = null;
    });

    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { layout(); self.render(); }, 150);
    });

    this.render();
    restart();
    return this;
  }

  var sliders = [];

  function initSliders() {
    $$(".w-slider").forEach(function (el) {
      var s = new Slider(el);
      if (s) { s.el = el; sliders.push(s); }
    });

    // 缩略图联动：data-thumbs-for="#mainSlider"
    sliders.forEach(function (thumb) {
      var target = thumb.el.getAttribute("data-thumbs-for");
      if (!target) return;
      var main = sliders.filter(function (s) { return "#" + s.el.id === target; })[0];
      if (!main) return;
      $$(".w-slide", thumb.el).forEach(function (slide, i) {
        slide.style.cursor = "pointer";
        slide.addEventListener("click", function () { main.go(i); });
      });
      main.onChange = function (i) { if (thumb.current() !== i) thumb.go(i); };
    });

    // 页面自定义的左右箭头，绑定到它前面最近的一个轮播
    ["#leftArrow", "#rightArrow"].forEach(function (sel) {
      var btn = $(sel);
      if (!btn) return;
      var target = null;
      sliders.forEach(function (s) {
        if (s.el.compareDocumentPosition(btn) & Node.DOCUMENT_POSITION_FOLLOWING) target = s;
      });
      if (!target) target = sliders[0];
      if (!target) return;
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        sel === "#leftArrow" ? target.prev() : target.next();
      });
    });
  }

  /* ---------- 5. 滚动进场动效 ---------- */
  var IX_STYLES = {
    "fade-up": { from: "translateY(60px)" },
    "fade-left": { from: "translateX(60px)" },
    "fade-right": { from: "translateX(-60px)" },
    "scalein": { from: "scale(1.08)" },
    "header-fade": { from: "none" },
    "footer-fade": { from: "none" },
    "index-section-fadedown": { from: "translateY(-40px)" }
  };

  function ixKey(v) {
    if (!v) return null;
    if (v.indexOf("scalein") === 0) return "scalein";
    if (v.indexOf("fade-up") === 0) return "fade-up";
    if (v.indexOf("fade-left") === 0) return "fade-left";
    if (v.indexOf("fade-right") === 0) return "fade-right";
    if (v.indexOf("index-section-fadedown") === 0) return "index-section-fadedown";
    if (v === "header-fade" || v === "footer-fade") return v;
    return null;
  }

  function initReveal() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var items = $$("[data-ix]").filter(function (el) { return ixKey(el.getAttribute("data-ix")); });
    if (reduce || !("IntersectionObserver" in window)) return;

    items.forEach(function (el) {
      var v = el.getAttribute("data-ix");
      var conf = IX_STYLES[ixKey(v)];
      var dm = v.match(/-d(\d+)/);
      el.style.opacity = 0;
      if (conf.from !== "none") el.style.transform = conf.from;
      el.style.transition = "opacity 800ms ease, transform 800ms ease";
      el.style.transitionDelay = (dm ? dm[1] : 0) + "ms";
      el.style.willChange = "opacity, transform";
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.opacity = 1;
        e.target.style.transform = "none";
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 6. 弹窗（条款 / 隐私 / 视频） ---------- */
  function show(el) { if (el) { el.style.display = "flex"; document.body.style.overflow = "hidden"; } }
  function hide(el) { if (el) { el.style.display = "none"; document.body.style.overflow = ""; } }

  function initLightbox() {
    var terms = $(".terms_lb_wrapper");
    var privacy = $(".piracy_lb_wrapper");

    // 免责声明门禁：页面载入即显示，点「接受」关闭
    // （不绑 Esc / 遮罩关闭 —— 这里需要用户明确确认）
    $$('[data-ix="lb-close"]').forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        hide(b.closest(".lb_wrapper") || $(".lb_wrapper"));
      });
    });

    $$('[data-ix="terms-lb-open"]').forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); show(terms); });
    });
    $$('[data-ix="piracy-lb-open"]').forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); show(privacy); });
    });
    $$('[data-ix="terms-lb-close"]').forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); hide(terms); });
    });
    $$('[data-ix="piracy-lb-close"]').forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); hide(privacy); });
    });

    // 视频弹窗：#N_videoBtn 打开 #N_video
    $$('[id$="_videoBtn"]').forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        show(document.getElementById(btn.id.replace("_videoBtn", "_video")));
      });
    });
    $$(".lb_video_wrapper").forEach(function (box) {
      $$(".lb_mask, .div-block-98", box).forEach(function (c) {
        c.addEventListener("click", function (e) { e.preventDefault(); hide(box); });
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      [terms, privacy].concat($$(".lb_video_wrapper")).forEach(hide);
    });
  }

  /* ---------- 7. 平滑滚动 + 首页栏目锚点 ---------- */
  function initScrollLinks() {
    $$('a[href^="#"]').forEach(function (a) {
      var id = a.getAttribute("href");
      if (id === "#" || a.hasAttribute("data-ix")) return;
      a.addEventListener("click", function (e) {
        var t = document.querySelector(id);
        if (!t) return;
        e.preventDefault();
        t.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    $$(".index_section_link").forEach(function (a) {
      a.addEventListener("click", function (e) {
        var anchor = a.getAttribute("data-anchor");
        if (!anchor) return;
        e.preventDefault();
        location.href = a.getAttribute("href") + "#" + anchor;
      });
    });
  }

  /* ---------- 启动 ---------- */
  function init() {
    initDropdowns();
    initNav();
    initStickyNav();
    initSliders();
    initReveal();
    initLightbox();
    initScrollLinks();
  }

  document.readyState === "loading"
    ? document.addEventListener("DOMContentLoaded", init)
    : init();
})();
