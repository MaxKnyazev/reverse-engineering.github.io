import * as Dialog from '@radix-ui/react-dialog';
import { useRef } from 'react';
import { X } from 'lucide-react';
import type { Item } from '../constants/categories';

export function ProductDetails({ item }: { item: Item }) {
  const trigger = useRef<HTMLButtonElement>(null);
  const scrollPosition = useRef(0);
  const topic = item.category === '3d-products' ? 'request' : 'equipment';

  return (
    <Dialog.Root
      onOpenChange={(open) => {
        if (open) scrollPosition.current = window.scrollY;
      }}
    >
      <Dialog.Trigger
        ref={trigger}
        className="action"
        aria-label={'Подробнее о позиции «' + item.name + '»'}
      >
        Подробнее
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="detail-overlay" />
        <Dialog.Content
          className="product-detail"
          onCloseAutoFocus={() => {
            // Restore the catalog position after the scrollbar returns, unless we navigated away.
            requestAnimationFrame(() => {
              if (trigger.current?.isConnected) window.scrollTo(0, scrollPosition.current);
            });
          }}
        >
          <Dialog.Close className="detail-close" aria-label="Закрыть">
            <X size={21} />
          </Dialog.Close>
          <div className="detail-body">
            <Dialog.Title>{item.name}</Dialog.Title>
            {item.image && (
              <img
                src={item.image}
                alt={item.name}
                onError={(event) => (event.currentTarget.hidden = true)}
              />
            )}
            <Dialog.Description>{item.description}</Dialog.Description>
            <a className="action" href={'#/contact/' + topic + '/' + item.id}>
              Запросить предложение
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
