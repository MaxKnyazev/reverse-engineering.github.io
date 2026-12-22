import { useRef, useState } from 'react';
import { contact, projects, services } from '../constants/homeData';
import { RequestForm } from '../components/RequestForm';
import { ArrowUpRight, ChevronDown, Phone } from 'lucide-react';

function ServiceInquiry({ service }: { service: (typeof services)[number] }) {
  const [open, setOpen] = useState(false);
  const block = useRef<HTMLDivElement>(null);

  function toggle() {
    setOpen(!open);
    if (!open) {
      requestAnimationFrame(() => {
        block.current?.scrollIntoView({
          block: 'nearest',
          behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
      });
    }
  }

  return (
    <div className="service-inquiry" ref={block}>
      <div className="service-actions">
        <button className="action" aria-expanded={open} aria-controls="service-form" onClick={toggle}>
          {open ? 'Свернуть форму' : 'Обсудить задачу'} <ChevronDown size={18} />
        </button>
        <a href={contact.tel}><Phone size={18} />{contact.phone}</a>
      </div>
      <div id="service-form" hidden={!open}>
        <RequestForm subject={'Запрос на услугу — ' + service.title} hint={service.requestHint}>
          <span className="eyebrow">{service.title}</span>
        </RequestForm>
      </div>
    </div>
  );
}

export function Showcase({ cases, slug }: { cases: boolean; slug: string }) {
  const root = cases ? 'projects' : 'services';
  const title = cases ? 'Наши проекты и реализованные решения' : 'Производство и инженерные услуги';
  const entries = cases ? projects : services;
  const item = entries.find((s) => s.id === slug);
  if (!item)
    return (
      <>
        <h1>{title}</h1>
        {cases && (
          <p>Демонстрационные примеры инженерных задач. Изображения приведены для иллюстрации.</p>
        )}
        <div className="tiles showcase">
          {entries.map((s) => (
            <a key={s.id} href={'#/' + root + '/' + s.id}>
              <img src={s.image} alt="" />
              <h3>
                {s.title} <ArrowUpRight size={22} />
              </h3>
              <p>{'scope' in s ? s.scope : s.name}</p>
            </a>
          ))}
        </div>
      </>
    );
  const details =
    'task' in item
      ? [
          ['Задача', item.task],
          ['Исходные условия', item.input],
          ['Решение', item.solution],
          ['Технология', item.method],
          ['Результат', item.result],
        ]
      : [
          ['Технология', item.method],
          ['Возможности', item.scope],
          ['Ограничения', item.limits],
          ['Пример применения', item.example],
        ];
  return (
    <>
      <a className="link" href={'#/' + root}>
        {title}
      </a>
      <h1>{'name' in item ? item.name : item.title}</h1>
      {cases && <p>Демонстрационный проект · Иллюстрация к задаче</p>}
      <div className="duo feature">
        <img src={item.image} alt={item.title} />
        <div>
          {details.map(([label, body]) => (
            <article key={label}>
              <h3>{label}</h3>
              <p>{body}</p>
            </article>
          ))}
          {'requestHint' in item && <ServiceInquiry key={item.id} service={item} />}
        </div>
      </div>
      {cases && <RequestForm subject={'Обсудить похожий проект — ' + item.title} />}
    </>
  );
}
