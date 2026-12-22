import { ArrowLeft, ArrowRight } from 'lucide-react';
import { categories, feeds, type Publication } from '../constants/media';
import { HousingDiagram } from '../components/HousingDiagram';
import '../styles/media.css';

function Cover({ item }: { item: Publication }) {
  return (
    <div className="media-art">
      {item.image === 'housing' ? (
        <HousingDiagram />
      ) : (
        <img src={`${import.meta.env.BASE_URL}images/${item.image}.svg`} alt="" />
      )}
    </div>
  );
}

function Preview({ item, large = false }: { item: Publication; large?: boolean }) {
  const Heading = large ? 'h2' : 'h3';
  return (
    <article className={large ? 'media-story' : 'media-card'}>
      <Cover item={item} />
      <div>
        <span className="eyebrow">{categories[item.category]}</span>
        <Heading>{item.title}</Heading>
        <p>{item.summary}</p>
        <a
          className={large ? 'action' : 'section-link'}
          href={`#/media/${item.category}/${item.id}`}
          aria-label={`Подробнее — ${item.title}`}
        >
          Подробнее <ArrowRight size={18} />
        </a>
      </div>
    </article>
  );
}

function PublicationPage({ item }: { item: Publication }) {
  return (
    <article className="media-detail">
      <a className="section-link" href="#/media"><ArrowLeft size={18} /> Все публикации</a>
      <h1>{item.title}</h1>
      <a className="eyebrow" href={'#/media/' + item.category}>{categories[item.category]}</a>
      <p>{item.summary}</p>
      <Cover item={item} />
      {item.sections.map(([heading, body]) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
      <div className="media-links">
        {item.links.map(([path, label]) => (
          <a className="section-link" key={path} href={'#/' + path}>
            {label} <ArrowRight size={18} />
          </a>
        ))}
      </div>
    </article>
  );
}

export function Media({ slug, detailId }: { slug: string; detailId?: string }) {
  const category = Object.hasOwn(categories, slug) ? slug : '';
  const items = category ? feeds.filter(item => item.category === category) : feeds;
  const publication = items.find(item => item.id === detailId);
  if (publication) return <PublicationPage item={publication} />;

  return (
    <div className="media-page">
      <h1>Медиа</h1>
      <nav className="media-nav" aria-label="Разделы медиа">
        {Object.entries({ '': 'Все', ...categories }).map(([id, name]) => (
          <a key={id} aria-current={category === id ? 'page' : undefined} href={id ? '#/media/' + id : '#/media'}>
            {name}
          </a>
        ))}
      </nav>
      {items.length ? (
        <>
          <Preview item={items[0]} large />
          <section className="recent-media">
            <h2>Последние публикации</h2>
            <div className="media-grid">
              {items.map(item => <Preview key={item.id} item={item} />)}
            </div>
          </section>
        </>
      ) : <p>Публикаций пока нет.</p>}
    </div>
  );
}
