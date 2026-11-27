import { useState } from 'react';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Прямые поставки',
    text: 'Получаем свежий срез из Эквадора, Кении и Голландии три раза в неделю. Цветы хранятся в холодильных камерах при +5 °C.',
  },
  {
    num: '02',
    title: 'Фото до отправки',
    text: 'Перед выездом курьера присылаем фотографию готового букета. Если нужно скорректировать оттенок или упаковку — поправим сразу.',
  },
  {
    num: '03',
    title: 'Бережная доставка',
    text: 'Перевозим композиции в аквапаках с водой и защитной транспортировочной коробке, чтобы букет доехал в идеальном виде.',
  },
];

const CARE_TIPS = [
  {
    title: 'Как правильно подрезать стебли?',
    content:
      'Обновите срез острым ножом или секатором под углом 45° на 1,5–2 см. Не используйте обычные ножницы — они пережимают сосуды стебля, и цветок хуже пьёт воду.',
  },
  {
    title: 'Какая вода нужна букету?',
    content:
      'Налейте в чистую вазу прохладную отстоянную воду примерно на треть высоты стеблей. Меняйте воду каждые 1–2 дня и убирайте листья, которые касаются воды.',
  },
  {
    title: 'Где лучше поставить вазу?',
    content:
      'Держите цветы подальше от прямого солнца, кондиционеров, батарей и спелых фруктов. Фрукты выделяют этилен, из-за которого лепестки быстрее осыпаются.',
  },
  {
    title: 'Как ухаживать за композицией в коробке?',
    content:
      'Внутри коробки находится флористическая губка. Подливайте в центр композиции 50–70 мл прохладной воды каждые 2 дня, стараясь не попадать на бутоны.',
  },
];

const LOCATIONS = [
  {
    name: 'Мастерская на Ц-1',
    address: 'Ташкент, ул. Буюк Ипак Йули, 14',
    hours: 'Ежедневно с 09:00 до 21:00',
    phone: '+998 71 200 44 10',
  },
  {
    name: 'Точка самовывоза — Мирабад',
    address: 'Ташкент, ул. Тараса Шевченко, 28',
    hours: 'Ежедневно с 10:00 до 22:00',
    phone: '+998 71 200 44 12',
  },
];

const INITIAL_FORM = {
  name: '',
  phone: '',
  budget: '400 000 – 600 000 сум',
  notes: '',
};

export default function Studio() {
  const [openTip, setOpenTip] = useState(0);
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
    setForm(INITIAL_FORM);
  }

  return (
    <div className="page">
      <div className="container">
        <div className="catalog-head">
          <h1 className="section-title">Мастерская KROKUS</h1>
          <p className="section-sub">
            Работаем со свежим сезонным цветком, оформляем мероприятия и
            собираем индивидуальные букеты по вашим пожеланиям
          </p>
        </div>

        <div className="studio-grid">
          {PRINCIPLES.map((item) => (
            <div key={item.num} className="studio-card">
              <div className="studio-card-num">{item.num}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <h2 className="section-title">Памятка по уходу</h2>
              <p className="section-sub">
                Четыре простых правила, чтобы букет радовал дольше недели
              </p>
            </div>
          </div>

          <div className="care-list">
            {CARE_TIPS.map((tip, index) => {
              const isOpen = openTip === index;
              return (
                <div key={tip.title} className="care-item">
                  <button
                    type="button"
                    className="care-trigger"
                    onClick={() => setOpenTip(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                  >
                    <span>{tip.title}</span>
                    <span>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <div className="care-content">{tip.content}</div>}
                </div>
              );
            })}
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <h2 className="section-title">Адреса и индивидуальный заказ</h2>
              <p className="section-sub">
                Оставьте заявку — подберём оттенки и соберём букет под ваш повод
              </p>
            </div>
          </div>

          <div className="contact-grid">
            <div>
              {LOCATIONS.map((loc) => (
                <div key={loc.name} className="location-card">
                  <h4>{loc.name}</h4>
                  <p>{loc.address}</p>
                  <p>{loc.hours}</p>
                  <p>{loc.phone}</p>
                </div>
              ))}
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              {submitted ? (
                <div className="form-success">
                  Заявка принята! Флорист свяжется с вами в ближайшее время и
                  предложит варианты композиции.
                </div>
              ) : (
                <>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    placeholder="Ваше имя"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    placeholder="Телефон (+998 ...)"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                  <select
                    name="budget"
                    className="form-input"
                    value={form.budget}
                    onChange={handleChange}
                  >
                    <option value="до 400 000 сум">Бюджет: до 400 000 сум</option>
                    <option value="400 000 – 600 000 сум">
                      Бюджет: 400 000 – 600 000 сум
                    </option>
                    <option value="600 000 – 1 000 000 сум">
                      Бюджет: 600 000 – 1 000 000 сум
                    </option>
                    <option value="от 1 000 000 сум">
                      Бюджет: от 1 000 000 сум
                    </option>
                  </select>
                  <textarea
                    name="notes"
                    className="form-textarea"
                    placeholder="Пожелания по цветам, оттенкам или тексту открытки..."
                    value={form.notes}
                    onChange={handleChange}
                  />
                  <button type="submit" className="btn btn-primary btn-full">
                    Отправить заявку
                  </button>
                </>
              )}
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}