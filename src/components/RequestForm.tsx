import { useState } from 'react';
import { contact } from '../constants/homeData';
import { Mail } from 'lucide-react';

export function RequestForm({ subject, items = '' }: { subject: string; items?: string }) {
  const [draft, setDraft] = useState('');
  return (
    <form
      className="request panel"
      onChange={() => setDraft('')}
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const body = [subject, items, fields.get('message'), fields.get('name'), fields.get('reply')]
          .filter(Boolean)
          .join('\n');
        setDraft(body);
      }}
    >
      <h3>{subject}</h3>
      <div className="duo">
        <label>
          Имя
          <input name="name" required autoComplete="name" maxLength={80} />
        </label>
        <label>
          Телефон или почта
          <input name="reply" required maxLength={120} />
        </label>
      </div>
      <label>
        Комментарий
        <textarea
          name="message"
          rows={3}
          placeholder="Опишите задачу, количество и сроки"
          maxLength={900}
        />
      </label>
      <p>
        Подготовьте письмо и отправьте его из своей почтовой программы. Чертежи можно приложить к письму.
      </p>
      {!draft ? (
        <button className="action">Подготовить письмо</button>
      ) : (
        <div role="status">
          <pre>{draft}</pre>
          <a
            className="action"
            href={
              'mailto:' +
              contact.email +
              '?subject=' +
              encodeURIComponent(subject) +
              '&body=' +
              encodeURIComponent(draft)
            }
          >
            <Mail size={18} />
            Открыть почту
          </a>
          <p>Если почта не открылась, скопируйте текст и отправьте на {contact.email}.</p>
        </div>
      )}
    </form>
  );
}
