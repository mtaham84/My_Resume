// ============================================
// TAHA MOUSAVI PORTFOLIO
// Shared bilingual site behavior
// English / فارسی
// ============================================

(function () {

  "use strict";


  const STORAGE_KEY = "taha-portfolio-language";


  function getLanguage() {

    if (document.body.classList.contains("resume")) return location.pathname.endsWith("cv-fa.html") ? "fa" : "en";
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (requested === "en" || requested === "fa") return requested;
    // Bare links always open in English; internal navigation carries lang explicitly.
    return "en";

  }


  function applyLanguage(language) {


    if (language !== "en" &&
        language !== "fa") {

      language = "en";

    }


    const isPersian = language === "fa";
    document.querySelectorAll("a[data-cv-link]").forEach(link => { link.href = isPersian ? "cv-fa.html" : "cv.html"; });
    document.querySelectorAll('a[data-language-link]').forEach(function (link) {
      const url = new URL(link.getAttribute('href'), window.location.href);
      url.searchParams.set('lang', language);
      link.href = url.href;
    });


    const html =
      document.documentElement;


    const body =
      document.body;


    // Language and direction

    html.setAttribute(
      "lang",
      isPersian ? "fa" : "en"
    );


    html.setAttribute(
      "dir",
      isPersian ? "rtl" : "ltr"
    );


    body.classList.toggle(
      "lang-fa",
      isPersian
    );


    body.classList.toggle(
      "lang-en",
      !isPersian
    );


    // Swap all translated elements

    document
      .querySelectorAll("[data-en]")
      .forEach(function (element) {


        const translatedText =
          isPersian

            ? element.getAttribute("data-fa")

            : element.getAttribute("data-en");


        if (
          translatedText !== null &&
          translatedText !== ""
        ) {

          element.textContent =
            translatedText;

        }

      });


    // Swap placeholders

    document
      .querySelectorAll("[data-en-placeholder]")
      .forEach(function (element) {


        const placeholder =
          isPersian

            ? element.getAttribute(
                "data-fa-placeholder"
              )

            : element.getAttribute(
                "data-en-placeholder"
              );


        if (placeholder !== null) {

          element.setAttribute(
            "placeholder",
            placeholder
          );

        }

      });


    // Update page title

    const title =
      document.querySelector(
        "title[data-en]"
      );


    if (title) {


      document.title =
        isPersian

          ? title.getAttribute("data-fa")

          : title.getAttribute("data-en");

    }


    // Update meta description

    const description =
      document.querySelector(
        'meta[name="description"][data-en]'
      );


    if (description) {


      const content =
        isPersian

          ? description.getAttribute(
              "data-fa"
            )

          : description.getAttribute(
              "data-en"
            );


      if (content) {

        description.setAttribute(
          "content",
          content
        );

      }

    }


    // Update language toggle

    document
      .querySelectorAll(
        ".lang-toggle button"
      )
      .forEach(function (button) {


        const buttonLanguage =
          button.getAttribute(
            "data-lang"
          );


        const isActive =
          buttonLanguage === language;


        button.classList.toggle(
          "is-active",
          isActive
        );


        button.setAttribute(
          "aria-pressed",
          String(isActive)
        );

      });


    // Save selected language

    try { localStorage.setItem(STORAGE_KEY, language); } catch (_) {}


    const next = document.querySelector('[name="_next"]');
    if (next) {
      const url = new URL(next.value);
      url.searchParams.set("lang",language);
      next.value = url.href;
    }
    const menu = document.querySelector('.hamburger');
    if (menu) menu.setAttribute('aria-label', isPersian ? 'منوی سایت' : 'Site menu');
    const search = document.querySelector('#filter');
    if (search) search.setAttribute('aria-label',search.placeholder);
    window.__currentLanguage =
      language;

  }


  function initializeLanguageToggle() {


    document
      .querySelectorAll(
        ".lang-toggle button"
      )
      .forEach(function (button) {


        button.addEventListener(
          "click",
          function () {


            const selectedLanguage =
              button.getAttribute(
                "data-lang"
              );


            if (document.body.classList.contains("resume")) {
              if (selectedLanguage !== getLanguage()) location.assign(selectedLanguage === "fa" ? "cv-fa.html" : "cv.html");
              return;
            }
            const currentScroll =
              window.scrollY;


            applyLanguage(selectedLanguage);
            const url = new URL(window.location.href);
            url.searchParams.set("lang", selectedLanguage);
            history.replaceState(null, "", url);


            window.scrollTo(
              0,
              currentScroll
            );

          }

        );

      });


    applyLanguage(
      getLanguage()
    );

  }


  function initializeMobileMenu() {


    const hamburger =
      document.querySelector(
        ".hamburger"
      );


    const navList =
      document.querySelector(
        ".navbar > ul"
      );


    if (
      !hamburger ||
      !navList
    ) {

      return;

    }


    document.addEventListener('click', event => {
      if (navList.classList.contains('is-open') && !hamburger.contains(event.target) && !navList.contains(event.target)) hamburger.click();
    });
    hamburger.addEventListener(
      "click",
      function () {


        const isOpen =
          navList.classList.toggle(
            "is-open"
          );


        hamburger.classList.toggle(
          "is-open",
          isOpen
        );


        hamburger.setAttribute(
          "aria-expanded",
          String(isOpen)
        );

      }

    );


    navList
      .querySelectorAll("a")
      .forEach(function (link) {


        link.addEventListener(
          "click",
          function () {


            navList.classList.remove(
              "is-open"
            );


            hamburger.classList.remove(
              "is-open"
            );


            hamburger.setAttribute(
              "aria-expanded",
              "false"
            );

          }

        );

      });

  }


  function initializeScrollBehavior() {


    if (
      "scrollRestoration"
      in history
    ) {

      history.scrollRestoration =
        "manual";

    }


    if (
      !window.location.hash
    ) {


      window.addEventListener(
        "load",
        function () {

          window.scrollTo(
            0,
            0
          );

        }

      );

    }

  }


  window.getSiteLang =
    getLanguage;


  window.applySiteLang =
    applyLanguage;


  document.addEventListener(
    "DOMContentLoaded",
    function () {


      initializeLanguageToggle();


      initializeMobileMenu();


      initializeScrollBehavior();


    }

  );


})();
(function () {
  // Resolve inbound links from the technology index even when the list is collapsed.
  function reveal() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target) return;
    const group = target.closest('details.technology');
    if (!group) return;
    group.open = true;
    target.scrollIntoView({block: 'start'});
    if (target.hasAttribute('tabindex')) target.focus({preventScroll:true});
  }
  window.addEventListener('hashchange', reveal);
  document.addEventListener('click', event => {
    const chip = event.target.closest('[data-role-link]');
    if (chip && chip.hash === location.hash) reveal();
  });
  window.addEventListener('DOMContentLoaded', () => {
    const status = document.querySelector('#submission-status');
    if (status && new URLSearchParams(location.search).get('submitted') === '1') status.hidden = false;
    const field = document.querySelector('#filter');
    if (field) {
      const catalog = document.querySelector('.catalog');
      const toggle = document.querySelector('#catalog-toggle');
      const rows = [...document.querySelectorAll('.lookup')];
      const groups = [...document.querySelectorAll('.catalog-group')];
      const total = rows.length;
      const normalize = s => s.toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c_-]/g,'');
      const keys = rows.map(row => normalize(row.querySelector('summary').textContent + ' ' +
        [...row.querySelectorAll('[data-en]')].map(el => el.dataset.en + ' ' + el.dataset.fa).join(' ')));
      const updateToggleLabel = () => {
        if (!toggle || !catalog) return;
        const expanded = catalog.classList.contains('is-expanded');
        toggle.setAttribute('aria-expanded', String(expanded));
        const sp = toggle.querySelector('span');
        if (!sp) return;
        sp.setAttribute('data-en', expanded ? 'Show fewer' : `Show all ${total} technologies`);
        sp.setAttribute('data-fa', expanded ? 'بستن موارد بیشتر' : `مشاهده همه ${total.toLocaleString('fa-IR')} فناوری`);
        sp.textContent = (window.__currentLanguage === 'fa' || document.documentElement.lang === 'fa')
          ? sp.getAttribute('data-fa')
          : sp.getAttribute('data-en');
      };
      if (toggle && catalog) {
        updateToggleLabel();
        toggle.addEventListener('click', () => {
          catalog.classList.toggle('is-expanded');
          updateToggleLabel();
        });
      }
      field.addEventListener('input', () => {
        const q = normalize(field.value);
        if (catalog) catalog.classList.toggle('is-searching', q.length > 0);
        if (toggle) toggle.hidden = q.length > 0;
        rows.forEach((row,i) => row.hidden = !keys[i].includes(q));
        groups.forEach(group => {
          const count = [...group.querySelectorAll('.lookup')].filter(row => !row.hidden).length;
          group.hidden = count === 0;
          const badge = group.querySelector('.catalog-group-count');
          if (badge) badge.textContent = count;
        });
        const output = field.closest('.search')?.querySelector('output');
        if (output) output.textContent = rows.filter(row => !row.hidden).length;
      });
    }
    const menu = document.querySelector('.hamburger');
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
        menu.click();
        menu.focus();
      }
    });
    reveal();
  });
})();