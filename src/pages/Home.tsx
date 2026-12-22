import { useState, useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { About } from './About';
import { Contact } from './Contact';
import { photos } from '../constants/homeData';
import { HomeSections } from '../components/HomeSections';

const slides = [
  ['Аддитивное производство', 'services/printing', photos.printer],
  ['Инженерные решения', 'projects', photos.parts],
  ['Оборудование', 'catalog', photos.machine],
];

function Hero() {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const start = useRef(0);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(motion.matches);
    motion.addEventListener('change', updateMotion);
    return () => motion.removeEventListener('change', updateMotion);
  }, []);
  useEffect(() => {
    if (reducedMotion) return;
    const id = setTimeout(() => setIndex((index + 1) % slides.length), 7000);
    return () => clearTimeout(id);
  }, [reducedMotion, index]);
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
          {slides[index][0]}
        </a>
        <div className="controls">
          <button aria-label="Предыдущий слайд" onClick={() => select(index - 1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Следующий слайд" onClick={() => select(index + 1)}>
            <ArrowRight />
          </button>
          0{index + 1} / 03
        </div>
        <div className="slide-tabs">
          {slides.map(([label, id], i) => (
            <a key={id} aria-current={index === i} href={'#/' + id}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Home({ topic, product }: { topic: string; product?: string }) {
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
      <HomeSections />
      <About />
      <Contact slug={topic} product={product} />
    </>
  );
}
