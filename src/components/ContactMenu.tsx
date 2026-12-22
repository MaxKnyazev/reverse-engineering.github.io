import * as Popover from '@radix-ui/react-popover';
import { Mail, MessageCircle, Phone, Send, X } from 'lucide-react';
import { contact } from '../constants/homeData';
import '../styles/contact-menu.css';

const channels = [
  { name: 'Telegram', href: contact.telegram, icon: <Send /> },
  { name: 'ВКонтакте', href: contact.vk, icon: 'VK' },
  { name: 'MAX', href: contact.max, icon: <MessageCircle /> },
  { name: 'Почта', href: 'mailto:' + contact.email, icon: <Mail />, detail: contact.email },
  { name: 'Телефон', href: contact.tel, icon: <Phone />, detail: contact.phone },
];

export function ContactMenu() {
  return (
    <Popover.Root>
      <Popover.Trigger className="contact-trigger" aria-label="Способы связи">
        <Mail size={26} />
        <X size={26} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className="contact-menu"
          side="top"
          align="end"
          sideOffset={12}
          collisionPadding={12}
          aria-label="Связаться с нами"
        >
          <strong>Связаться с нами</strong>
          {channels.map(({ name, href, icon, detail }) => {
            const content = (
              <>
                <span className="channel-icon" aria-hidden="true">{icon}</span>
                <span>
                  {name}
                  {(!href || detail) && <small>{detail || 'Ссылка не указана'}</small>}
                </span>
              </>
            );
            return href ? (
              <Popover.Close asChild key={name}>
                <a className="channel" href={href} target={detail ? undefined : '_blank'} rel="noreferrer">
                  {content}
                </a>
              </Popover.Close>
            ) : (
              <div key={name} className="channel" aria-disabled="true">{content}</div>
            );
          })}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
