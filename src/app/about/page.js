const toolset = [
  "Logic Pro X",
  "Ableton Live",
  "Spitfire Audio",
  "Native Instruments",
  "Arturia Collection",
  "Kontakt orchestral suite",
];

const focusAreas = [
  {
    title: "Narrative themes",
    detail:
      "Build motifs that evolve with the player, from hub spaces to finales.",
  },
  {
    title: "Adaptive gameplay",
    detail:
      "Layered and vertical remixing to respond to combat, stealth, and travel.",
  },
  {
    title: "Worldbuilding",
    detail:
      "Sonic textures that make regions feel alive and distinct.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-12">
      <section className="hero-panel">
        <p className="mono">О композиторе</p>
        <h1 className="mt-4 text-4xl md:text-5xl leading-tight">
          Я создаю музыку для миров, которые движутся вместе с игроком.
        </h1>
        <p className="section-lead mt-4 max-w-2xl">
          areonDoT — композитор из Берлина, специализирующийся на интерактивной музыке. Опыт в кино и саунд-дизайне помогает создавать саундтреки, которые адаптируются к геймплею и усиливают сюжет.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="chip">8+ лет в индустрии</span>
          <span className="chip">Удалённые проекты</span>
          <span className="chip">Саундтрек для трейлеров</span>
        </div>
      </section>

      <section>
        <h2 className="section-title">Основные направления</h2>
        <div className="grid-3 mt-6">
          {[
            { title: "Сюжетные темы", detail: "Мотивы, которые развиваются вместе с игроком — от хаба до финала." },
            { title: "Адаптивный геймплей", detail: "Слои и вертикальный ремикс для боя, стелса и перемещения." },
            { title: "Миростроение", detail: "Звуковые текстуры, делающие регионы живыми и уникальными." },
          ].map((area) => (
            <div className="section-card" key={area.title}>
              <h3 className="text-xl">{area.title}</h3>
              <p className="section-lead mt-3">{area.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-card">
        <h2 className="section-title">Инструменты</h2>
        <p className="section-lead max-w-2xl">
          Работаю с модульными сессиями, чтобы быстро выдавать дорожки для маркетинга и событий.
        </p>
        <div className="grid-3 mt-6">
          {[
            "Logic Pro X",
            "Ableton Live",
            "Spitfire Audio",
            "Native Instruments",
            "Arturia Collection",
            "Kontakt orchestral suite",
          ].map((tool) => (
            <div className="pill-button" key={tool}>
              {tool}
            </div>
          ))}
        </div>
      </section>

      <section className="section-card">
        <h2 className="section-title">Рабочий процесс</h2>
        <div className="grid-2 mt-6">
          {[
            { title: "Ознакомление", detail: "Сюжет, концепт-арт и игровые референсы." },
            { title: "Палитра", detail: "Создание карты звуков и инструментов." },
            { title: "Продакшн", detail: "Итеративные треки с еженедельными ревью." },
            { title: "Доставка", detail: "Дорожки, лупы и инструкции по интеграции." },
          ].map((step) => (
            <div key={step.title}>
              <p className="mono">{step.title}</p>
              <p className="mt-2">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
