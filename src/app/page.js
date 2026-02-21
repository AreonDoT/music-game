export default function Home() {
  return (
    <div className="flex flex-col gap-12">
      <section className="hero-panel">
        <p className="mono">Оригинальная музыка для игровых миров</p>
        <h1 className="mt-4 text-4xl md:text-5xl leading-tight">
          Саундтреки, которые заставляют игроков почувствовать атмосферу до появления босса.
        </h1>
        <p className="section-lead mt-4 max-w-2xl">
          Я пишу адаптивные партитуры, темы персонажей и атмосферные системы для студий, которые хотят, чтобы их миры жили. От первого прототипа до релиза — я формирую эмоциональную арку вашей истории.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="chip">Адаптивные слои</span>
          <span className="chip">Кинематографические моменты</span>
          <span className="chip">Внедрение в движок</span>
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <button className="pill-button" type="button">
            Записаться на консультацию
          </button>
          <button className="pill-button" type="button">
            Послушать избранные треки
          </button>
        </div>
      </section>

      <section>
        <h2 className="section-title">Избранные треки</h2>
        <p className="section-lead max-w-2xl">
          Три фирменных композиции для напряжения, удивления и динамики.
        </p>
        <div className="grid-3 mt-6">
          {[
            {
              title: "Эхо небесной кузницы",
              mood: "Мифическое исследование",
              detail: "Слоистые струнные с развивающимися синтезаторами.",
            },
            {
              title: "Полночный рейд",
              mood: "Стелс и погоня",
              detail: "Приглушенные медные и перкуссия для напряжения.",
            },
            {
              title: "Неоновый урожай",
              mood: "Городское перемещение",
              detail: "Тёплые пэды и арпеджио.",
            },
          ].map((track) => (
            <div className="section-card" key={track.title}>
              <p className="mono">{track.mood}</p>
              <h3 className="mt-3 text-xl">{track.title}</h3>
              <p className="section-lead mt-3">{track.detail}</p>
              <p className="mono mt-6">Preview on request</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="grid-2">
          <div className="section-card">
            <h2 className="section-title">Услуги</h2>
            <p className="section-lead">
              Индивидуальная музыка для сюжетных моментов вашей игры. Включает дорожки, лупы и готовые для интеграции файлы.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="chip">Тематические сюиты</span>
              <span className="chip">Боевая система</span>
              <span className="chip">Атмосферные зоны</span>
              <span className="chip">Пакеты для live ops</span>
            </div>
          </div>
          <div className="section-card">
            <h2 className="section-title">Сотрудничество</h2>
            <p className="section-lead">
              Работаю напрямую с гейм-директорами и аудио-лидами. Еженедельные ревью помогают держать музыку в соответствии с изменениями дизайна и целями спринта.
            </p>
            <div className="mt-6 grid-2">
              <div>
                <p className="mono">Сроки</p>
                <p className="mt-2">2–10 недель на этап</p>
              </div>
              <div>
                <p className="mono">Результаты</p>
                <p className="mt-2">Дорожки, лупы, вертикальные срезы</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 className="section-title">Отзывы</h2>
        <div className="grid-3 mt-6">
          {[
            {
              quote:
                "areonDoT превращает абстрактные идеи в цельную звуковую атмосферу.",
              name: "Ведущий дизайнер, Northlane Studio",
            },
            {
              quote:
                "Каждый трек был с лупами и дорожками — легко интегрировать.",
              name: "Аудио-директор, Drift Labs",
            },
            {
              quote:
                "Трейлер стал мощнее благодаря идеально выстроенному саундтреку.",
              name: "Продюсер, Emberlight",
            },
          ].map((item) => (
            <div className="section-card" key={item.name}>
              <p className="section-lead">"{item.quote}"</p>
              <p className="mono mt-6">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section-card">
        <h2 className="section-title">Контакты</h2>
        <p className="section-lead max-w-2xl">
          Отправьте описание игры, референсы или график производства. Я отвечу в течение двух рабочих дней.
        </p>
        <div className="mt-6 grid-2">
          <div>
            <p className="mono">Почта</p>
            <p className="mt-2">hello@areondot.audio</p>
          </div>
          <div>
            <p className="mono">Доступность</p>
            <p className="mt-2">Окно бронирования: Q2 2026</p>
          </div>
        </div>
      </section>
    </div>
  );
}
