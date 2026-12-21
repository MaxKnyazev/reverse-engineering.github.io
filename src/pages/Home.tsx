import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, Phone, MapPin, Mail } from 'lucide-react';
import { contact, photos, services, projects } from '../constants/homeData';
import { categories } from '../constants/categories';

const slides = [
  ['Аддитивное производство', 'services/printing', photos.printer],
  ['Инженерные решения', 'projects', photos.parts],
  ['Оборудование', 'catalog', photos.machine],
];

function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const start = useRef(0);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const stop = () => {
      if (motion.matches) setPaused(true);
    };
    motion.addEventListener('change', stop);
    return () => motion.removeEventListener('change', stop);
  }, []);
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setIndex((index + 1) % slides.length), 7000);
    return () => clearTimeout(id);
  }, [paused, index]);
  const select = (i: number) => setIndex((i + slides.length) % slides.length);
  return (
    <section
      className="hero"
      aria-label="Направления работы"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = start.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 60) select(index + Math.sign(dx));
      }}
    >
      <a className="hero-photo" href={'#/' + slides[index][1]} aria-label={slides[index][0]}>
        {slides.map(([label, , src], i) => (
          <img key={label} src={src} alt="" className={i === index ? 'show' : ''} />
        ))}
      </a>
      <div className="wrap stage">
        <div className="eyebrow">Воронеж · Производство и проектирование</div>
        <h1>
          Реверс
          <br />
          Инжиниринг
        </h1>
        <a className="hero-link" href={'#/' + slides[index][1]} key={index}>
          {slides[index][0]} <ArrowUpRight />
        </a>
        <div className="controls">
          <button aria-label="Предыдущий слайд" onClick={() => select(index - 1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Следующий слайд" onClick={() => select(index + 1)}>
            <ArrowRight />
          </button>
          <button aria-label={paused ? 'Продолжить показ' : 'Пауза'} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          0{index + 1} / 03
        </div>
        <div className="slide-tabs">
          {slides.map(([label, id], i) => (
            <a key={id} aria-current={index === i} href={'#/' + id}>
              {label}
              <ArrowUpRight size={18} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <section className="wrap block">
        <span className="eyebrow">01 / Производство</span>
        <h2>От образца до готовой детали</h2>
        <div className="tiles">
          {[
            [
              'Инженерная подготовка',
              'Восстанавливаем модель по образцу, готовим чертежи и проверяем геометрию.',
            ],
            [
              'Производство в Воронеже',
              'Подбираем материал и технологию для прототипа или малой серии, планируем обработку и контроль.',
            ],
            [
              'Оснащение предприятий',
              'Помогаем выбрать принтер, сканер, расходные материалы и оборудование для постобработки.',
            ],
          ].map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      {[
        {
          title: 'Производство и инженерные услуги',
          id: 'services',
          image: photos.parts,
          links: services.map((s) => [s.title, s.id]),
        },
        {
          title: 'Продажа оборудования и материалов',
          id: 'catalog',
          image: photos.machine,
          links: categories.map((c) => [c.title, c.id]),
        },
        {
          title: 'Проекты и реализованные решения',
          id: 'projects',
          image: photos.studio,
          links: projects.map((p) => [p.title, p.id]),
        },
      ].map(({ title, id, image, links }, i) => (
        <section key={id} className="band">
          <div className="wrap block duo feature">
            <a href={'#/' + id}>
              <img alt={title} src={image} loading="lazy" />
            </a>
            <div>
              <span className="eyebrow">
                0{i + 2} / {['Услуги', 'Каталог', 'Проекты'][i]}
              </span>
              <h2>{title}</h2>
              <div className="lines">
                {links.map(([name, slug]) => (
                  <a key={slug} href={'#/' + id + '/' + slug}>
                    {name}
                    <ArrowUpRight size={17} />
                  </a>
                ))}
              </div>
              <a className="action" href={'#/' + id}>
                Подробнее <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </section>
      ))}
      <section className="wrap block">
        <span className="eyebrow">05 / Медиа</span>
        <h2>Новости и материалы</h2>
        <div className="tiles four">
          {[
            ['Новости', 'media/news'],
            ['Блог', 'media/blog'],
            ['Экспертные статьи', 'media/articles'],
            ['FAQ', 'faq'],
          ].map(([label, id]) => (
            <a key={id} href={'#/' + id}>
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </section>
      <section className="band">
        <div className="wrap block">
          <span className="eyebrow">06 / Контакты</span>
          <h2>Обсудить задачу</h2>
          <div className="tiles">
            <a href="#/contact">
              <MapPin />
              Адрес и схема проезда<p>{contact.address}</p>
            </a>
            <a href={contact.tel}>
              <Phone />
              Позвонить<p>{contact.phone}</p>
            </a>
            <a href={'mailto:' + contact.email}>
              <Mail />
              Написать<p>{contact.email}</p>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
