import { allProducts } from './products';

export const categories = [
  { id: 'printers', title: '3D-принтеры', text: 'Промышленные и бытовые принтеры' },
  { id: 'scanners', title: '3D-сканеры', text: 'Промышленные и бытовые сканеры' },
  {
    id: 'furnaces',
    title: 'Печи для термообработки',
    text: 'Подбор по размеру камеры и температурному диапазону.',
  },
  {
    id: 'finishing',
    title: 'Оборудование для постобработки',
    text: 'Галтовка, пескоструйная обработка и аквабласт.',
  },
  {
    id: 'powders',
    title: 'Металлические порошки',
    text: 'Подбор сплава и фракции для аддитивного производства.',
  },
  { id: 'materials', title: 'Расходные материалы и комплектующие', text: 'Материалы для 3D-печати' },
  {
    id: 'support',
    title: 'Сервис и запасные части',
    text: 'Техническая поддержка и комплектующие для аддитивного оборудования.',
  },
  { id: 'tools', title: 'Режущий инструмент', text: 'Инструмент для обработки деталей' },
  {
    id: 'machines',
    title: 'Металлообрабатывающие станки',
    text: 'Подбор станка по операциям и габаритам заготовок.',
  },
];

export type Item = {
  id: string;
  name: string;
  category: string;
  description: string;
  priceValue?: number;
  image?: string;
};
export const inventory: Item[] = categories.flatMap<Item>((c) => {
  const existing = allProducts.filter((p) => p.category === c.id);
  return existing.length ? existing : [{ id: c.id, name: c.title, category: c.id, description: c.text }];
});
