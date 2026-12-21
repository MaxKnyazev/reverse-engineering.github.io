import { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Catalog, Basket, type Cart } from './pages/Catalog';
import { Showcase } from './pages/Services';
import { About } from './pages/About';
import { Media } from './pages/Blog';
import { Contact } from './pages/Contact';
import { FAQ } from './pages/FAQ';
import { inventory } from './constants/categories';
import { menuItems } from './constants/menuItems';

const cartKey = 'ri-cart-v1';
function readCart(): Cart {
  const result: Cart = {};
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey) || '{}');
    for (const { id } of inventory) {
      if (Number.isSafeInteger(saved[id]) && saved[id] > 0) result[id] = saved[id];
    }
  } catch {
    /* The cart still works when storage is disabled. */
  }
  return result;
}

export default function App() {
  const [route, setRoute] = useState(location.hash);
  const [cart, setCart] = useState(readCart);
  const main = useRef<HTMLElement>(null);
  const [, page, slug = ''] = route.split('/');
  const change = (id: string, n: number) =>
    setCart((old) => ({ ...old, [id]: Math.max(0, (old[id] || 0) + n) }));

  useEffect(() => {
    try {
      localStorage.setItem(cartKey, JSON.stringify(cart));
    } catch {
      /* session only */
    }
  }, [cart]);
  useEffect(() => {
    const update = () => setRoute(location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  useEffect(() => {
    const title =
      menuItems.find(([id]) => id === page)?.[1] ||
      (page === 'faq' ? 'FAQ' : page === 'cart' ? 'Корзина' : 'Главная');
    document.title = title + ' — Реверс Инжиниринг';
    const target =
      slug &&
      (page === 'contact' ? 'request' : page === 'about' ? 'documents' : page === 'media' ? 'feed' : '');
    if (target) document.getElementById(target)?.scrollIntoView();
    else window.scrollTo(0, 0);
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries)
        if (entry.isIntersecting) {
          entry.target.classList.add('arrive');
          observer.unobserve(entry.target);
        }
    });
    main.current
      ?.querySelectorAll('.tiles > *, .feature > *, .block > h2, #faq-sections > div > *')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  function content() {
    switch (page) {
      case 'catalog':
        return <Catalog category={slug} cart={cart} change={change} />;
      case 'cart':
        return <Basket cart={cart} change={change} />;
      case 'projects':
      case 'services':
        return <Showcase cases={page === 'projects'} slug={slug} />;
      case 'media':
        return <Media slug={slug} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact slug={slug} />;
      case 'faq':
        return <FAQ onRequestClick={() => (location.hash = '/contact/question')} />;
      default:
        return <Home />;
    }
  }

  return (
    <>
      <Header key={route} page={page} count={Object.values(cart).reduce((a, b) => a + b, 0)} />
      <main ref={main} className={page && page !== 'faq' ? 'wrap page' : ''}>
        {page && page !== 'faq' && (
          <a className="home-link" href="#/">
            ← Главная
          </a>
        )}
        {content()}
      </main>
      <Footer />
    </>
  );
}
