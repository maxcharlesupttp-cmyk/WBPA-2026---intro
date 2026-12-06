const translations = {
  en: {
    title: "Warner Bros. Pictures Animation Logo",
    animationLabel: "Animation",
    play: "Play",
    replay: "Replay",
    exportWebm: "Export WebM",
    exportMp4: "Export MP4",
    styleSketch: "Sketch",
    styleCel: "Cel / 2D",
    style3D: "3D Studio"
  },
  es: {
    title: "Logo de Warner Bros. Pictures Animation",
    animationLabel: "Animation",
    play: "Reproducir",
    replay: "Repetir",
    exportWebm: "Exportar WebM",
    exportMp4: "Exportar MP4",
    styleSketch: "Boceto",
    styleCel: "Cel / 2D",
    style3D: "Estudio 3D"
  },
  fr: {
    title: "Logo Warner Bros. Pictures Animation",
    animationLabel: "Animation",
    play: "Lecture",
    replay: "Rejouer",
    exportWebm: "Exporter WebM",
    exportMp4: "Exporter MP4",
    styleSketch: "Esquisse",
    styleCel: "Cellulo / 2D",
    style3D: "Studio 3D"
  },
  uk: {
    title: "Логотип Warner Bros. Pictures Animation",
    animationLabel: "Animation",
    play: "Відтворити",
    replay: "Повторити",
    exportWebm: "Експорт WebM",
    exportMp4: "Експорт MP4",
    styleSketch: "Скетч",
    styleCel: "2D Анімація",
    style3D: "3D Студія"
  }
};

export const i18n = {
  locale: "en",

  setLocale(lang) {
    this.locale = translations[lang] ? lang : "en";
    this.applyToDOM();
  },

  t(key) {
    return translations[this.locale]?.[key] ?? translations.en[key] ?? key;
  },

  applyToDOM() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = this.t(key);
    });
    document.title = this.t("title");
  }
};
