import { projects, services } from '../constants/homeData';
import { RequestForm } from '../components/RequestForm';
import { ArrowUpRight } from 'lucide-react';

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
        </div>
      </div>
      <RequestForm
        subject={(cases ? 'Обсудить похожий проект — ' : 'Запрос на услугу — ') + item.title}
      />
    </>
  );
}
