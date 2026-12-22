import { contact } from '../constants/homeData';
import { RequestForm } from '../components/RequestForm';
import { ArrowUpRight, FileText, Mail, Phone } from 'lucide-react';
import '../styles/contact.css';

const topics = [
  ['request', 'Производство', 'Запрос на производство', 'Что нужно изготовить? Укажите материал, количество и желаемый срок.'],
  ['equipment', 'Оборудование', 'Коммерческий запрос по оборудованию', 'Какая модель вас интересует или для каких задач подбираете оборудование?'],
  ['question', 'Вопрос', 'Вопрос специалисту', 'О чём вы хотите спросить инженера?'],
  ['visit', 'Визит', 'Посещение предприятия', 'Когда вам удобно приехать и что вы хотели бы посмотреть?'],
  ['partners', 'Партнёрство', 'Партнёрство и сотрудничество', 'Расскажите о вашей компании и предложении.'],
  ['career', 'Карьера', 'Карьера и практика', 'Расскажите о специализации, опыте и интересующих задачах.'],
  ['documents', 'Документы', 'Документы и реквизиты', 'Какие документы или реквизиты вам нужны?'],
];

export function Contact({ slug, product }: { slug: string; product?: string }) {
  const [active, , subject, hint] = topics.find(([id]) => id === slug) || topics[0];
  const request = product ? subject + ' — ' + product : subject;
  return (
    <section className="wrap page block" id="/contact">
      <span className="eyebrow">07 / Контакты</span>
      <h2>Обсудить задачу</h2>
      <div className="contact-layout">
        <div className="office">
          <h3>Офис в Воронеже</h3>
          <p>{contact.address}</p>
          <div className="office-links">
            <a href={contact.tel}><Phone />{contact.phone}</a>
            <a href={'mailto:' + contact.email}><Mail />{contact.email}</a>
            <a href="#/contact/documents"><FileText />Запросить реквизиты</a>
            <a href={contact.map} target="_blank" rel="noreferrer">
              <ArrowUpRight />Построить маршрут в Яндекс Картах
            </a>
          </div>
          <iframe
            title="Карта проезда к офису"
            loading="lazy"
            src={
              'https://yandex.ru/map-widget/v1/?mode=search&text=' +
              encodeURIComponent('Воронеж, улица Свободы, 31')
            }
          />
        </div>
        <div id="request">
          <RequestForm subject={request} hint={hint}>
            <fieldset>
              <legend>Тема обращения</legend>
              <div className="contact-topics">
                {topics.map(([id, label]) => (
                  <label key={id}>
                    <input
                      type="radio"
                      name="topic"
                      value={id}
                      checked={id === active}
                      onChange={() => (location.hash = '/contact/' + id)}
                    />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {product && <div className="contact-product">{product}</div>}
          </RequestForm>
        </div>
      </div>
    </section>
  );
}
