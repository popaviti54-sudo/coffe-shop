import { useEffect, useRef, useState } from 'react';
import {
  Coffee,
  Croissant,
  Sparkles,
  Clock,
  MapPin,
  Phone,
  Send,
  Heart,
  Instagram,
  Wifi,
  Leaf,
  ChevronDown,
} from 'lucide-react';
import { menu, heroImage, aboutImage, contactImage, gallery } from '@/data/menu';

type TabId = 'coffee' | 'food' | 'specials';

const TAB_ICONS: Record<TabId, typeof Coffee> = {
  coffee: Coffee,
  food: Croissant,
  specials: Sparkles,
};

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function TagBadge({ tag }: { tag: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-mocha/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-mocha-dark">
      {tag}
    </span>
  );
}

function MenuSection() {
  const [active, setActive] = useState<TabId>('coffee');
  const category = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <section id="menu" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-mocha">Наше меню</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-espresso sm:text-4xl">
            Напитки и блюда
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cocoa/80">
            Готовим на зерне свежей обжарки, а выпечку привозим каждое утро из собственной пекарни.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-10 flex flex-wrap justify-center gap-2 sm:gap-3">
            {menu.map((cat) => {
              const Icon = TAB_ICONS[cat.id as TabId];
              const isActive = cat.id === active;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id as TabId)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'bg-espresso text-cream shadow-lg shadow-espresso/20'
                      : 'bg-white/70 text-cocoa hover:bg-white hover:shadow-md'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-mocha/15 sm:p-10">
            <ul key={active} className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {category.items.map((item, idx) => (
                <li
                  key={item.name}
                  className="animate-fade-in-up border-b border-dashed border-mocha/25 pb-5 last:border-none"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-espresso">
                      {item.name}
                      {item.tag && <TagBadge tag={item.tag} />}
                    </h3>
                    <span className="shrink-0 font-display text-lg font-bold text-mocha-dark">
                      {item.price} ₽
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-cocoa/75">{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#menu', label: 'Меню' },
    { href: '#about', label: 'О нас' },
    { href: '#contact', label: 'Контакты' },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/90 shadow-md backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2">
            <Coffee className="h-6 w-6 text-mocha-dark" />
            <span className="font-display text-xl font-bold tracking-wide text-espresso">
              Тёплый угол
            </span>
          </a>
          <nav className="hidden items-center gap-8 sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-cocoa transition-colors hover:text-mocha-dark"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="tel:+79080814462"
            className="hidden items-center gap-2 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-all hover:bg-cocoa hover:shadow-lg sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            +7 908 081-44-62
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Уютный интерьер кофейни"
            className="animate-slow-zoom h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/70 via-espresso/50 to-espresso/80" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
          <p className="animate-fade-in-up inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-cream ring-1 ring-cream/30">
            <Leaf className="h-3.5 w-3.5" />
            Зерно свежей обжарки
          </p>
          <h1 className="animate-fade-in-up delay-1 mt-6 font-display text-4xl font-bold leading-tight text-cream sm:text-6xl">
            Тёплый угол
          </h1>
          <p className="animate-fade-in-up delay-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-cream/90 sm:text-xl">
            Кофейня, где каждое утро начинается с аромата свежего эспрессо, а выпечку вынимают из
            печи за несколько минут до вашего прихода.
          </p>
          <div className="animate-fade-in-up delay-3 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full bg-mocha-light px-8 py-3.5 font-semibold text-espresso shadow-lg transition-all hover:bg-cream hover:shadow-xl"
            >
              Смотреть меню
              <ChevronDown className="h-4 w-4" />
            </a>
            <a
              href="https://t.me/FuckingFabl0us"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-8 py-3.5 font-semibold text-cream ring-1 ring-cream/40 backdrop-blur-sm transition-all hover:bg-cream/20"
            >
              <Send className="h-4 w-4" />
              Написать в Telegram
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-28 right-16 hidden opacity-70 lg:block">
          <div className="animate-steam h-1 w-1 rounded-full bg-cream/60 blur-[2px]" />
          <div className="animate-steam mt-2 h-1 w-1 rounded-full bg-cream/50 blur-[2px]" style={{ animationDelay: '1.2s' }} />
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 -mt-14 px-4 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-3">
          {[
            {
              icon: Clock,
              title: 'Открыты с 8:00',
              text: 'Каждый день, без выходных — до 22:00',
            },
            {
              icon: Wifi,
              title: 'Свободный Wi-Fi',
              text: 'Работать и учиться у нас удобно и приятно',
            },
            {
              icon: Heart,
              title: 'Своя пекарня',
              text: 'Круассаны и пироги — прямо из печи каждое утро',
            },
          ].map((feature, idx) => (
            <Reveal key={feature.title} delay={idx * 120}>
              <div className="flex h-full flex-col items-center gap-2 rounded-2xl bg-white/90 p-7 text-center shadow-lg ring-1 ring-mocha/15 transition-transform duration-300 hover:-translate-y-1">
                <feature.icon className="h-8 w-8 text-mocha" />
                <h3 className="font-display text-lg font-semibold text-espresso">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-cocoa/75">{feature.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <MenuSection />

      {/* Gallery */}
      <section className="bg-latte/60 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-mocha">Атмосфера</p>
            <h2 className="mt-3 font-display text-3xl font-bold text-espresso sm:text-4xl">
              Загляните на чашечку
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
            {gallery.map((photo, idx) => (
              <Reveal key={photo.url} delay={idx * 80}>
                <div className="group aspect-[4/5] overflow-hidden rounded-2xl shadow-md">
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-mocha/15 rotate-2" />
              <img
                src={aboutImage}
                alt="Бариста готовит кофе"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl"
              />
            </div>
          </Reveal>
          <Reveal delay={150}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-mocha">О нас</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-snug text-espresso sm:text-4xl">
              Место, куда хочется возвращаться
            </h2>
            <p className="mt-6 text-base leading-relaxed text-cocoa/85">
              «Тёплый угол» — это небольшая семейная кофейня. Мы варим кофе на спешелти-зерне,
              печём десерты сами и знаем постоянных гостей по именам.
            </p>
            <p className="mt-4 text-base leading-relaxed text-cocoa/85">
              Здесь можно спокойно поработать утром, встретиться с друзьями днём и просто
              побыть в тишине с чашкой рафа вечером.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                'Спешелти-зерно местной обжарки',
                'Альтернативные способы заваривания: V60, кемекс, аэропресс',
                'Молоко на выбор: классическое, овсяное, кокосовое',
                'Десерты без сахара — по запросу',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-cocoa">
                  <Coffee className="mt-0.5 h-4 w-4 shrink-0 text-mocha" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0">
          <img
            src={contactImage}
            alt="Стойка кофейни"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-espresso/85" />
        </div>

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-mocha-light">
              Контакты
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-cream sm:text-4xl">
              Мы всегда на связи
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-cream/85">
              Позвоните, напишите в Telegram или просто приходите — сейчас расскажем, где нас найти.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <a
                href="tel:+79080814462"
                className="group flex flex-col items-center gap-2 rounded-2xl bg-cream/10 p-7 ring-1 ring-cream/25 backdrop-blur-sm transition-all hover:bg-cream/20"
              >
                <Phone className="h-7 w-7 text-mocha-light" />
                <span className="text-xs font-semibold uppercase tracking-widest text-cream/70">
                  Телефон
                </span>
                <span className="font-display text-xl font-bold text-cream">
                  +7 908 081-44-62
                </span>
              </a>
              <a
                href="https://t.me/FuckingFabl0us"
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col items-center gap-2 rounded-2xl bg-cream/10 p-7 ring-1 ring-cream/25 backdrop-blur-sm transition-all hover:bg-cream/20"
              >
                <Send className="h-7 w-7 text-mocha-light" />
                <span className="text-xs font-semibold uppercase tracking-widest text-cream/70">
                  Telegram
                </span>
                <span className="font-display text-xl font-bold text-cream">
                  @FuckingFabl0us
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="mt-6 flex flex-col items-center justify-center gap-4 text-sm text-cream/85 sm:flex-row sm:gap-10">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-mocha-light" />
                Ежедневно с 8:00 до 22:00
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-mocha-light" />
                ул. Кофейная, 12 — центр города
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-espresso py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <Coffee className="h-5 w-5 text-mocha-light" />
            <span className="font-display text-lg font-bold text-cream">Тёплый угол</span>
          </div>
          <div className="flex items-center gap-5">
            <a
              href="tel:+79080814462"
              className="text-sm text-cream/75 transition-colors hover:text-cream"
            >
              +7 908 081-44-62
            </a>
            <a
              href="https://t.me/FuckingFabl0us"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="text-cream/75 transition-colors hover:text-cream"
            >
              <Send className="h-5 w-5" />
            </a>
            <a
              href="#top"
              aria-label="Instagram"
              className="text-cream/75 transition-colors hover:text-cream"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>
        </div>
        <p className="mt-6 text-center text-xs text-cream/50">
          © 2026 Кофейня «Тёплый угол». Сделано с любовью к кофе.
        </p>
      </footer>
    </div>
  );
}

export default App;
