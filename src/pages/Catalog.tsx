import { useState } from 'react';
import { ShoppingCart, Settings2, Minus, Plus, Trash2 } from 'lucide-react';
import { categories, inventory } from '../constants/categories';
import { RequestForm } from '../components/RequestForm';

export type Cart = Record<string, number>;
type Props = { cart: Cart; change: (id: string, n: number) => void };
const price = (n?: number) => (n ? n.toLocaleString('ru-RU') + ' ₽' : 'По запросу');

export function Catalog({ category, cart, change }: Props & { category: string }) {
  const [query, setQuery] = useState('');
  const [max, setMax] = useState('');
  const [sort, setSort] = useState('');
  const [quote, setQuote] = useState(false);
  const items = inventory.filter((item) => {
    const group = categories.find((c) => c.id === item.category)!;
    return (
      (!category || category === item.category) &&
      [item.name, item.description, group.title, group.text]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()) &&
      (!max || (item.priceValue !== undefined && item.priceValue <= Number(max))) &&
      (!quote || !item.priceValue)
    );
  });
  if (sort)
    items.sort((a, b) =>
      !a.priceValue
        ? b.priceValue
          ? 1
          : 0
        : !b.priceValue
          ? -1
          : (a.priceValue - b.priceValue) * (sort === 'asc' ? 1 : -1),
    );
  return (
    <>
      <h1>Каталог оборудования и материалов</h1>
      <div className="filters">
        <label>
          Поиск
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Название или описание"
          />
        </label>
        <label>
          Категория
          <select value={category} onChange={(e) => (location.hash = '/catalog/' + e.target.value)}>
            <option value="">Все категории</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
        <label>
          Цена до, ₽
          <input
            type="number"
            min="0"
            value={max}
            disabled={quote}
            onChange={(e) => setMax(e.target.value)}
          />
        </label>
        <label>
          Сортировка
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="">По категориям</option>
            <option value="asc">Сначала дешевле</option>
            <option value="desc">Сначала дороже</option>
          </select>
        </label>
      </div>
      <div className="bar summary">
        <label>
          <input
            type="checkbox"
            checked={quote}
            onChange={(e) => {
              setQuote(e.target.checked);
              setMax('');
            }}
          />{' '}
          Только по запросу
        </label>
        <button
          onClick={() => {
            setQuery('');
            setMax('');
            setQuote(false);
            setSort('');
            location.hash = '/catalog';
          }}
        >
          Сбросить фильтры
        </button>
        <a className="action" href="#/cart">
          <ShoppingCart size={18} />
          Корзина и запрос КП
        </a>
      </div>
      <p>Найдено позиций — {items.length}</p>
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
            <p>{p.description}</p>
            <strong>{price(p.priceValue)}</strong>
            <button className="action" onClick={() => change(p.id, 1)}>
              {cart[p.id] ? 'Добавить ещё · ' + cart[p.id] + ' в корзине' : 'В корзину'}
            </button>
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
    </>
  );
}

export function Basket({ cart, change }: Props) {
  const list = inventory.filter((p) => cart[p.id]);
  const text = list.map((p) => p.name + ' × ' + cart[p.id]).join('\n');
  const sum = list.reduce((n, p) => n + (p.priceValue || 0) * cart[p.id], 0);
  return (
    <>
      <h1>Корзина</h1>
      <a className="link" href="#/catalog">
        Вернуться в каталог
      </a>
      {!list.length ? (
        <p>Корзина пуста</p>
      ) : (
        <>
          {list.map((p) => (
            <div className="cart-row" key={p.id}>
              <strong>{p.name}</strong>
              <div className="stepper">
                <button
                  aria-label={'Уменьшить — ' + p.name}
                  disabled={cart[p.id] === 1}
                  onClick={() => change(p.id, -1)}
                >
                  <Minus />
                </button>
                {cart[p.id]}
                <button aria-label={'Увеличить — ' + p.name} onClick={() => change(p.id, 1)}>
                  <Plus />
                </button>
              </div>
              <span>{price(p.priceValue && p.priceValue * cart[p.id])}</span>
              <button aria-label={'Удалить — ' + p.name} onClick={() => change(p.id, -cart[p.id])}>
                <Trash2 />
              </button>
            </div>
          ))}
          <h3>Итого по позициям с ценой — {sum.toLocaleString('ru-RU')} ₽</h3>
          <RequestForm key={text} subject="Запрос коммерческого предложения" items={text} />
        </>
      )}
    </>
  );
}
