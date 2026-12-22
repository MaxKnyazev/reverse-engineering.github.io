import { useEffect, useState, type ReactNode } from 'react';
import { contact } from '../constants/homeData';
import { Mail } from 'lucide-react';

interface RequestFormProps {
  subject: string;
  hint?: string;
  children?: ReactNode;
}

export function RequestForm({ subject, hint, children }: RequestFormProps) {
  const [draft, setDraft] = useState('');
  useEffect(() => setDraft(''), [subject]);
  return (
    <form
      className="request panel"
      onChange={() => setDraft('')}
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const body = [subject, fields.get('message'), fields.get('name'), fields.get('reply')]
          .filter(Boolean)
          .join('\n');
        setDraft(body);
      }}
    >
      {children || <h3>{subject}</h3>}
      <div className="duo">
        <label>
          Ваше имя
          <input name="name" required autoComplete="name" placeholder="Как к вам обращаться" maxLength={80} />
        </label>
        <label>
          Телефон или почта
          <input name="reply" required placeholder="Куда ответить" maxLength={120} />
        </label>
      </div>
      <label>
        Сообщение
        <textarea
          name="message"
          rows={4}
          placeholder={hint || 'Опишите задачу, количество и сроки'}
          maxLength={900}
        />
      </label>
      {!draft ? (
        <div className="request-send">
          <button className="action"><Mail size={18} />Подготовить письмо</button>
          <p>Проверьте текст, затем приложите файлы и отправьте письмо в почтовом приложении.</p>
        </div>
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
