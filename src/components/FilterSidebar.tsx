import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { categories, inventory } from '../constants/categories';

interface FilterSidebarProps {
  category: string;
  subcategory: string;
}

export function FilterSidebar({ category, subcategory }: FilterSidebarProps) {
  const [open, setOpen] = useState(true);
  const options = new Map<string, string>();
  for (const item of inventory) {
    if (item.category === category && item.subcategory) {
      options.set(item.subcategory.id, item.subcategory.title);
    }
  }

  return (
    <aside className="catalog-filters" aria-label="Фильтры каталога">
      <h2>Фильтры</h2>
      <button
        className="category-toggle"
        aria-expanded={open}
        aria-controls="catalog-groups"
        onClick={() => setOpen(!open)}
      >
        Категория
        {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      <div id="catalog-groups" hidden={!open}>
        {[{ id: '', title: 'Все товары' }, ...categories].map(({ id, title }) => (
          <div key={id}>
            <label>
              <input
                type="radio"
                name="category"
                value={id}
                checked={category === id}
                onChange={() => {
                  location.hash = id ? '/catalog/' + id : '/catalog';
                }}
              />
              {title}
            </label>
            {category === id && options.size > 1 && (
              <fieldset>
                <legend>Подкатегория</legend>
                {[['', 'Все подкатегории'], ...options].map(([key, name]) => (
                  <label key={key}>
                    <input
                      type="radio"
                      name="subcategory"
                      value={key}
                      checked={subcategory === key}
                      onChange={() => {
                        location.hash = '/catalog/' + id + (key ? '/' + key : '');
                      }}
                    />
                    {name}
                  </label>
                ))}
              </fieldset>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
}
