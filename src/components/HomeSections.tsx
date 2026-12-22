import { useState } from 'react';
import { ArrowRight, Box, ScanLine, DraftingCompass, Plus } from 'lucide-react';
import { photos, projects } from '../constants/homeData';
import { allProducts } from '../constants/products';
import { feeds } from '../constants/media';
import { ProductDetails } from './ProductDetails';
import { HousingDiagram } from './HousingDiagram';
import '../styles/home-sections.css';

const paths = [
  {
    label: 'Есть образец',
    icon: ScanLine,
    image: 'sample',
    alt: 'Сканирование металлического фланца',
    title: 'Восстановить деталь без чертежа',
    intro:
      'Если деталь изношена, точная копия повторит её дефекты. Сначала выясняем, где поверхность стёрлась и как деталь соединяется с соседними узлами.',
    steps: [
      'Сканируем образец и измеряем посадочные места.',
      'Восстанавливаем исходную геометрию в CAD.',
      'Передаём 3D-модель и чертёж с согласованными размерами.',
    ],
  },
  {
    label: 'Есть чертёж',
    icon: DraftingCompass,
    image: 'drawing',
    alt: 'Чертёж фланца с размерами и разрезом',
    title: 'Подготовить изделие к выпуску',
    intro:
      'По чертежу определяем, какие поверхности требуют точной обработки. От размера партии зависит, стоит ли печатать каждую деталь или изготовить мастер-модель для литья.',
    steps: [
      'Проверяем размеры, допуски и требования к материалу.',
      'Строим модель и выбираем способ изготовления.',
      'Изготавливаем образец и сверяем его с чертежом.',
    ],
  },
  {
    label: 'Есть 3D-модель',
    icon: Box,
    image: 'model',
    alt: 'Трёхмерная модель фланца с сеткой',
    title: 'Проверить конструкцию на прототипе',
    intro:
      'Перед запуском серии можно проверить, как детали встанут на свои места. Для этого уточняем, что важно воспроизвести на прототипе — форму, посадку или поведение под нагрузкой.',
    steps: [
      'Проверяем стенки, зазоры и габариты модели.',
      'Выбираем материал, ориентацию детали и технологию печати.',
      'Снимаем поддержки и готовим прототип к пробной сборке.',
    ],
  },
];

function Engineering() {
  const [selected, setSelected] = useState(0);
  const path = paths[selected];
  return (
    <section className="workshop">
      <div className="wrap block">
        <span className="eyebrow">02 / Услуги</span>
        <h2>Производство и инженерные услуги</h2>
        <div className="workshop-grid" data-reveal>
          <img
            src={`${import.meta.env.BASE_URL}images/${path.image}.svg`}
            loading="lazy"
            alt={path.alt}
          />
          <div>
            <div className="path-picker" role="group" aria-label="Что у вас есть для начала работы?">
              {paths.map(({ label, icon: Icon }, i) => (
                <button key={label} aria-pressed={i === selected} onClick={() => setSelected(i)}>
                  <Icon size={20} />
                  {label}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              <h3>{path.title}</h3>
              <p>{path.intro}</p>
              <ol>
                {path.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <a className="action" href="#/services">
              Все услуги <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

const selection = [
  {
    id: '3',
    use: 'Оцифровка',
    note: 'Сканируйте исходную деталь для построения модели. Заявленная точность сканирования — до 0,05 мм.',
  },
  {
    id: '1',
    use: 'Печать',
    note: 'Рабочая область 500 × 500 × 500 мм позволяет печатать крупные прототипы целиком.',
  },
  {
    id: '8',
    use: 'Материал',
    note: 'ABS-пластик для функциональных деталей, которым важны прочность и термостойкость. Масса филамента — 1 кг.',
  },
];

function Equipment() {
  return (
    <section className="wrap block equipment">
      <span className="eyebrow">03 / Каталог</span>
      <h2>Продажа оборудования и материалов</h2>
      <div className="equipment-intro">
        <p>
          Подбираем оборудование под размеры деталей, точность и объём выпуска. Вот что может пригодиться
          мастерской, которая восстанавливает детали по образцам.
        </p>
        <a className="section-link" href="#/catalog">
          Весь каталог <ArrowRight size={18} />
        </a>
      </div>
      <div className="equipment-grid">
        {selection.map(({ id, use, note }) => {
          const item = allProducts.find((p) => p.id === id);
          if (!item) return null;
          return (
            <article key={id} data-reveal>
              <div className="equipment-image">
                <img src={item.image} alt={item.name} loading="lazy" />
              </div>
              <span className="section-label">{use}</span>
              <h3>{item.name}</h3>
              <p>{note}</p>
              <ProductDetails item={item} />
            </article>
          );
        })}
      </div>
    </section>
  );
}

function CaseStudy() {
  const project = projects.find((p) => p.id === 'housing')!;
  return (
    <section className="case-study">
      <div className="wrap block">
        <span className="eyebrow">04 / Проекты</span>
        <h2>Проекты и реализованные решения</h2>
        <div className="case-grid" data-reveal>
          <HousingDiagram />
          <article>
            <span className="section-label">Демонстрационный проект</span>
            <h3>{project.name}</h3>
            <p>
              Плата помещается внутри корпуса, но удастся ли подключить кабель после сборки? Чтобы
              проверить это до заказа оснастки, достаточно напечатать обе половины корпуса.
            </p>
            <dl>
              <dt>Что проверяем</dt>
              <dd>Совпадают ли разъёмы платы с вырезами в корпусе и хватает ли места для штекера.</dd>
              <dt>Как проверяем</dt>
              <dd>
                Печатаем детали из пластика методом FDM, устанавливаем плату и подключаем кабели при
                закрытой крышке.
              </dd>
              <dt>Результат</dt>
              <dd>{project.result}</dd>
            </dl>
            <a className="section-link" href="#/projects">
              Все проекты <ArrowRight size={18} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

function Publications() {
  const news = feeds.find(item => item.category === 'news')!;
  const blog = feeds.find(item => item.category === 'blog')!;
  const article = feeds.find(item => item.category === 'articles')!;
  return (
    <section className="wrap block publications">
      <span className="eyebrow">05 / Медиа</span>
      <h2>Новости и материалы</h2>
      <div className="publication-grid">
        <article className="lead-story" data-reveal>
          <img src={photos.studio} loading="lazy" alt="" />
          <span className="section-label">Экспертная статья</span>
          <h3>{article.title}</h3>
          <p>{article.summary}</p>
          <a className="section-link" href="#/media/articles">
            К экспертным статьям <ArrowRight size={18} />
          </a>
        </article>
        <div data-reveal>
          {[blog, news].map(({ category: id, title, summary }) => (
            <article key={id}>
              <span className="section-label">{id === 'blog' ? 'Блог' : 'Новости компании'}</span>
              <h3>{title}</h3>
              <p>{summary}</p>
              <a className="section-link" href={'#/media/' + id}>
                {id === 'blog' ? 'Открыть блог' : 'Все новости'} <ArrowRight size={16} />
              </a>
            </article>
          ))}
          <details>
            <summary>
              Можно ли заказать одну деталь? <Plus size={20} />
            </summary>
            <p>
              Для единичного изделия можно заказать функциональный прототип. Укажите назначение детали,
              размеры и условия работы, чтобы инженер мог подобрать материал.
            </p>
          </details>
          <a className="section-link" href="#/faq">
            Все вопросы и ответы <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function HomeSections() {
  return (
    <>
      <Engineering />
      <Equipment />
      <CaseStudy />
      <Publications />
    </>
  );
}
