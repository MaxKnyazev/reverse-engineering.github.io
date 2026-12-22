import { Brand } from './Header';
import { contact } from '../constants/homeData';

export function Footer() {
  return (
    <footer>
      <div className="wrap bar">
        <Brand />
        <a href="#/about/documents">Документы</a>
        <a href="#/faq">FAQ</a>
        <a href="#/contact/partners">Сотрудничество</a>
        <a href={'mailto:' + contact.email}>{contact.email}</a>
        <a href={contact.tel}>{contact.phone}</a>
      </div>
      <small className="wrap copyright">
        © {new Date().getFullYear()} Реверс Инжиниринг
      </small>
    </footer>
  );
}
