import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ContactMenu } from './components/ContactMenu';
import { Home } from './pages/Home';
import { Catalog } from './pages/Catalog';
import { Showcase } from './pages/Services';
import { Media } from './pages/Blog';
import { FAQ } from './pages/FAQ';
import { inventory } from './constants/categories';
import { menuItems } from './constants/menuItems';

export default function App() {
  const [route, setRoute] = useState(location.hash);
  const main = useRef<HTMLElement>(null);
  const [, page, slug = '', detailId] = route.split('/');

  const home = !page || page === 'about' || page === 'contact';

  useEffect(() => {
    const update = () => setRoute(location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);
  const previousPage = useRef<string>();
  useLayoutEffect(() => {
    const filtering = page === 'catalog' && previousPage.current === page;
    previousPage.current = page;
    const title = menuItems.find(([id]) => id === page)?.[1] || (page === 'faq' ? 'FAQ' : 'Главная');
    document.title = title + ' — Реверс Инжиниринг';
    const target = {
      contact: slug ? 'request' : '/contact',
      about: slug || '/about',
    }[page];
    const section = target && document.getElementById(target);
    if (section) {
      if (section instanceof HTMLDetailsElement) section.open = true;
      if (!document.activeElement?.matches('#request input[name="topic"]:checked')) {
        section.scrollIntoView();
      }
    } else if (!filtering) window.scrollTo(0, 0);
    if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Hide only offscreen blocks before paint. Observer callbacks can run a frame later.
    const pending = Array.from(
      main.current!.querySelectorAll(
        '.tiles > *, .feature > *, .block > h2, [data-reveal], #faq-sections > div > *',
      ),
    ).filter((el) => el.getBoundingClientRect().top >= window.innerHeight);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          target.classList.replace('reveal-pending', 'arrive');
        }
      },
      { rootMargin: '0px 0px 32px' },
    );
    pending.forEach((el) => {
      el.classList.add('reveal-pending');
      observer.observe(el);
    });
    return () => {
      observer.disconnect();
      pending.forEach((el) => el.classList.remove('reveal-pending', 'arrive'));
    };
  }, [route]);

  function content() {
    switch (page) {
      case 'cart':
      case 'catalog':
        return <Catalog category={slug} subcategory={detailId || ''} />;
      case 'projects':
      case 'services':
        return <Showcase cases={page === 'projects'} slug={slug} />;
      case 'media':
        return <Media slug={slug} detailId={detailId} />;
      case 'faq':
        return <FAQ onRequestClick={() => (location.hash = '/contact/question')} />;
      default:
        return (
          <Home
            topic={page === 'contact' ? slug : ''}
            product={
              page === 'contact' && (slug === 'equipment' || slug === 'request')
                ? inventory.find((p) => p.id === detailId)?.name
                : undefined
            }
          />
        );
    }
  }

  return (
    <>
      <Header key={route} page={page} />
      <main
        ref={main}
        className={!home && page !== 'faq' ? 'wrap page' : ''}
        onFocusCapture={(event) =>
          event.target.closest('.reveal-pending, .arrive')?.classList.remove('reveal-pending', 'arrive')
        }
        onAnimationEnd={(event) => {
          if (event.animationName === 'rise' && event.target instanceof Element) {
            event.target.classList.remove('arrive');
          }
        }}
      >
        {!home && page !== 'faq' && (
          <a className="home-link" href="#/">
            ← Главная
          </a>
        )}
        {content()}
      </main>
      <Footer />
      <ContactMenu />
    </>
  );
}
