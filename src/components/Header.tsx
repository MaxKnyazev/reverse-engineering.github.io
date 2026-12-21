import { useState, useEffect } from 'react';
import { Menu, X, ShoppingCart, ArrowUpRight } from 'lucide-react';
import { menuItems } from '../constants/menuItems';
import { contact } from '../constants/homeData';

export function Brand() {
  return (
    <a className="brand" href="#/" aria-label="Реверс Инжиниринг — главная">
      <svg width="44" height="46" viewBox="0 0 44 46" aria-hidden="true">
        <path
          fill="currentColor"
          d="M22 0 44 12 22 24 0 12Z M0 17 19.5 28V46L0 35Z M44 17 24.5 28V35L44 24Z M44 28 24.5 39V46L44 35Z"
        />
      </svg>
      <span>
        Реверс
        <br />
        Инжиниринг
      </span>
    </a>
  );
}

export function Header({ page, count }: { page: string; count: number }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);
  return (
    <header
      className="mast"
      onClick={(e) => {
        if ((e.target as Element).closest('a')) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <Brand />
        <nav className={open ? 'expanded' : ''}>
          {menuItems.map(([id, label]) => (
            <a key={id} href={'#/' + id} aria-current={page === id ? 'page' : undefined}>
              {label}
            </a>
          ))}
          <a className="mobile-phone" href={contact.tel}>
            {contact.phone}
          </a>
        </nav>
        <div className="reach">
          <a href={contact.tel}>{contact.phone}</a>
          <a href={'mailto:' + contact.email}>{contact.email}</a>
        </div>
        <a className="basket" href="#/cart" aria-label={'Корзина, товаров ' + count}>
          <ShoppingCart size={21} />
          {count > 0 && <sup>{count}</sup>}
        </a>
        <a className="action quick" href="#/contact/request">
          Запрос <ArrowUpRight size={18} />
        </a>
        <button className="burger" aria-expanded={open} aria-label="Меню" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
