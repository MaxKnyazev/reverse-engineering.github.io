import { useState } from 'react';
import { Settings2 } from 'lucide-react';
import { categories, inventory } from '../constants/categories';

import { ProductDetails } from '../components/ProductDetails';
import { FilterSidebar } from '../components/FilterSidebar';

export function Catalog({ category, subcategory }: { category: string; subcategory: string }) {
  const [query, setQuery] = useState('');
  const items = inventory.filter((item) => {
    const group = categories.find((c) => c.id === item.category)!;
    return (
      (!category || category === item.category) &&
      (!subcategory || item.subcategory?.id === subcategory) &&
      [item.name, item.description, item.subcategory?.title, group.title, group.text]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase())
    );
  });
  return (
    <>
      <h1>Каталог оборудования и материалов</h1>
      <div className="catalog-layout">
        <FilterSidebar category={category} subcategory={subcategory} />
        <div>
          <label>
            Поиск
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Название или описание"
            />
          </label>
          <div className="bar summary">
            <span role="status">Найдено позиций — {items.length}</span>
            <button
              onClick={() => {
                setQuery('');
                location.hash = '/catalog';
              }}
            >
              Сбросить фильтры
            </button>
          </div>
          <div className="tiles products">
            {items.map((p) => (
              <article key={p.id}>
                <div className="product-photo">
                  <Settings2 size={54} />
                  {p.image && (
                    <img
                      src={p.image}
                      alt={p.name}
                      loading="lazy"
                      onError={(e) => (e.currentTarget.hidden = true)}
                    />
                  )}
                </div>
                <h3>{p.name}</h3>
                <ProductDetails item={p} />
              </article>
            ))}
          </div>
          {!items.length && (
            <p>
              Измените условия поиска или{' '}
              <a className="link" href="#/contact/equipment">
                запросите подбор
              </a>
              .
            </p>
          )}
        </div>
      </div>
    </>
  );
}
