import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import logo from '../assets/7760e2a5004e86ae1d04ece7c0620c45fd399cb3.png';
import { menuItems } from '../constants/menuItems';
import { contact } from '../constants/homeData';

export function Brand() {
  return (
    <a className="brand" href="#/" aria-label="Реверс Инжиниринг — главная">
      <img src={logo} alt="" width="48" height="48" />
      <span>
        Реверс
        <br />
        Инжиниринг
      </span>
    </a>
  );
}

export function Header({ page }: { page: string }) {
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
