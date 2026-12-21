import { contact } from '../constants/homeData';
import { RequestForm } from '../components/RequestForm';

const topics = [
  ['request', 'Запрос на производство'],
  ['equipment', 'Коммерческий запрос по оборудованию'],
  ['visit', 'Посещение предприятия'],
  ['partners', 'Партнёрство и сотрудничество'],
  ['career', 'Карьера и практика'],
  ['documents', 'Документы и реквизиты'],
  ['question', 'Вопрос специалисту'],
];

export function Contact({ slug }: { slug: string }) {
  const subject = topics.find(([id]) => id === slug)?.[1] || topics[0][1];
  return (
    <>
      <h1>Контакты и сотрудничество</h1>
      <div className="duo">
        <div>
          <h3>Офис в Воронеже</h3>
          <p>{contact.address}</p>
          <div className="lines">
            <a href={contact.map} target="_blank" rel="noreferrer">
              Схема проезда в Яндекс Картах ↗
            </a>
            <a href={contact.tel}>{contact.phone}</a>
            <a href={'mailto:' + contact.email}>{contact.email}</a>
            <a href="#/contact/documents">Запросить карточку предприятия и реквизиты</a>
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
          <label>
            Тема обращения
            <select
              value={subject}
              onChange={(e) => (location.hash = '/contact/' + e.target.selectedOptions[0].dataset.id)}
            >
              {topics.map(([id, text]) => (
                <option key={id} data-id={id}>
                  {text}
                </option>
              ))}
            </select>
          </label>
          <RequestForm key={subject} subject={subject} />
        </div>
      </div>
    </>
  );
}
