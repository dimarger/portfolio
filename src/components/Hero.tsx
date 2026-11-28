import { useLanguage } from "../i18n/LanguageContext";
import { translations } from "../i18n/translations";

export default function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;
  const media = import.meta.env.BASE_URL + "media/";

  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div>
          <p className="hero__kicker">{t.kicker}</p>
          <h1 className="hero__title">{t.title}</h1>
          <p className="hero__subtitle">{t.subtitle}</p>
          <div className="hero__actions">
            <a className="contact__cta" href="https://t.me/maybewritee" target="_blank" rel="noreferrer">
              {lang === "ru" ? "Обсудить задачу" : "Discuss a project"} ↗
            </a>
            <a href="#work" className="hero__cta">{t.cta} ↓</a>
          </div>
        </div>
        <figure className="hero__film">
          <figcaption>
            <strong>CallScope</strong>
            <span>{lang === "ru" ? "Видеообзор · 0:22" : "Product film · RU · 0:22"}</span>
          </figcaption>
          <video controls playsInline preload="metadata" poster={media + "callscope.webp"}
            aria-label={lang === "ru" ? "Видеообзор CallScope" : "CallScope product film in Russian"}
            src={media + "callscope.mp4"}>
            <track kind="subtitles" srcLang="en" label="English" src={media + "callscope.en.vtt"} default={lang === "en"} />
            <a href={media + "callscope.mp4"}>CallScope MP4</a>
          </video>
          <a href="#callscope">{lang === "ru" ? "Посмотреть разбор звонка" : "Explore a sample call report"} →</a>
        </figure>
      </div>
    </section>
  );
}
