const NAYZKO_LANG = {
  get() {
    return localStorage.getItem("nayzko_language") || "ar";
  },

  set(lang) {
    if (!["ar", "fr", "en"].includes(lang)) return;

    localStorage.setItem("nayzko_language", lang);
    this.apply();
  },

  apply() {
    const lang = this.get();

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-ar]").forEach(element => {
      const value = element.getAttribute("data-" + lang);

      if (value === null) return;

      if (element.tagName === "INPUT") {
        element.placeholder = value;
      } else {
        element.textContent = value;
      }
    });

    document.querySelectorAll("[data-language-selector]").forEach(select => {
      select.value = lang;
    });
  }
};

function setNayzkoLanguage(lang) {
  NAYZKO_LANG.set(lang);
}

document.addEventListener("DOMContentLoaded", () => {
  NAYZKO_LANG.apply();
});
