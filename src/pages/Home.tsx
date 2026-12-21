import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState, useMemo, useRef, useEffect } from 'react';
import { heroSlides, advantages, testimonials } from '@/constants/homeData';
import { allProducts } from '@/constants/products';

interface HomeProps {
  onRequestClick: (productName?: string) => void;
  onNavigate: (page: string) => void;
}

export function Home({ onRequestClick, onNavigate }: HomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const featuredProducts = useMemo(() => {
    return allProducts.slice(0, 3);
  }, []);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const reset = () => {
      clearTimeout(timer);
      if (!motion.matches) {
        timer = setTimeout(() => {
          setCurrentSlide(prev => (prev + 1) % heroSlides.length);
        }, 6000);
      }
    };
    reset();
    motion.addEventListener('change', reset);
    return () => {
      motion.removeEventListener('change', reset);
      clearTimeout(timer);
    };
  }, [currentSlide]);

  const selectSlide = (index: number) => {
    setCurrentSlide((index + heroSlides.length) % heroSlides.length);
  };

  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null;
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;

    const distance = touchStartX.current - touchEndX.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe && currentSlide < heroSlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
    if (isRightSwipe && currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleSlideClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth >= 1024) return;

    const target = e.target as HTMLElement;
    if (target.closest('button, a')) {
      return;
    }

    const clickX = e.clientX;
    const screenWidth = window.innerWidth;
    const middleX = screenWidth / 2;

    if (clickX > middleX && currentSlide < heroSlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
    else if (clickX < middleX && currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section id="hero" className="home-hero" aria-label="О компании и услугах">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="slide-track"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            onClick={handleSlideClick}
          >
            {heroSlides.map((slide, index) => (
              <div key={slide.title} className="hero-slide" aria-hidden={index !== currentSlide}>
                <div className="slide-copy">
                  <span className="slide-label">3D Solutions</span>
                  <h1>{slide.title}</h1>
                  <p>{slide.description}</p>
                  <div className="slide-actions">
                    <button onClick={() => onRequestClick()}>Оставить заявку</button>
                    <button onClick={() => onNavigate(slide.page)}>{slide.buttonText}</button>
                  </div>
                </div>
                <div className="slide-photo">
                  <ImageWithFallback src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>
          <div className="slide-controls">
            <button aria-label="Предыдущий слайд" onClick={() => selectSlide(currentSlide - 1)}>
              <ArrowLeft size={18} />
            </button>
            {heroSlides.map((slide, index) => (
              <button
                key={slide.title}
                aria-label={slide.title}
                aria-pressed={index === currentSlide}
                onClick={() => selectSlide(index)}
              />
            ))}
            <button aria-label="Следующий слайд" onClick={() => selectSlide(currentSlide + 1)}>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section id="advantages" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[#212121] mb-12">
            Наши преимущества
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <div
                key={index}
                className="bg-[#F8F9FA] rounded-xl p-8 text-center hover:shadow-xl transition-all hover:scale-105 border border-gray-200"
              >
                <div className="w-16 h-16 bg-[#D32F2F] bg-opacity-10 rounded-full flex items-center justify-center text-[#D32F2F] mx-auto mb-4">
                  {advantage.icon}
                </div>
                <h3 className="text-[#212121] mb-3">
                  {advantage.title}
                </h3>
                <p className="text-gray-600">
                  {advantage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="py-20 bg-[#F8F9FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div data-reveal className="flex items-center justify-between mb-12">
            <h2 className="text-[#212121]">
              Популярные товары
            </h2>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('catalog');
              }}
              className="text-[#D32F2F] hover:text-[#B71C1C] transition-colors"
            >
              Смотреть все →
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
                onRequestClick={onRequestClick}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[#212121] mb-12">
            Отзывы клиентов
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-[#F8F9FA] rounded-xl p-8 border border-gray-200"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#D32F2F] text-[#D32F2F]"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold text-[#212121]">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.company}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-20 bg-[#1a1a1a] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Готовы начать проект?</h2>
          <p className="text-xl mb-8 text-gray-100">
            Оставьте заявку, и наш менеджер свяжется с вами для
            консультации
          </p>
          <button
            onClick={() => onRequestClick()}
            className="px-8 py-4 bg-white text-[#D32F2F] rounded-lg hover:bg-gray-100 transition-all hover:shadow-2xl hover:scale-105 cursor-pointer"
          >
            Получить консультацию
          </button>
        </div>
      </section>
    </div>
  );
}
