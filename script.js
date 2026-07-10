const translations = {
  ru: {
    nav: { services: 'Услуги', philosophy: 'Философия', care: 'Забота', reviews: 'Отзывы', contacts: 'Контакты', book: 'Записаться' },
    hero: { description: 'Премиальная стоматология в Баку — точность, эстетика и забота о каждой улыбке с первого визита.', hours: 'Открыто · Закрывается в 18:00', bookCta: 'Записаться на приём', servicesCta: 'Наши услуги' },
    services: {
      title: 'Наши услуги',
      subtitle: 'Индивидуальные решения для здоровья и красоты вашей улыбки',
      items: {
        implants: { title: 'Имплантация', description: 'Восстановление зубов с пожизненной гарантией производителя. Безболезненно и с точностью до микрона.', cta: 'Подробнее' },
        veneers: { title: 'Художественная реставрация', description: 'Виниры и эстетическая реставрация — естественная улыбка, созданная с ювелирной точностью.', cta: 'Подробнее' },
        aligners: { title: 'Ортодонтия на элайнерах', description: 'Невидимое выравнивание зубов без брекетов. Комфортно, дискретно, с предсказуемым результатом.', cta: 'Подробнее' },
        hygiene: { title: 'Профессиональная гигиена', description: 'Глубокая чистка, полировка и профилактика — основа здоровья зубов и свежести улыбки.', cta: 'Подробнее' }
      }
    },
    philosophy: {
      title: 'Философия клиники',
      subtitle: 'Три принципа, на которых строится каждый приём',
      items: {
        experience: { title: 'Опыт', description: 'Команда врачей с многолетней практикой и сотнями успешных кейсов — от простой гигиены до сложной имплантации.' },
        precision: { title: 'Точность и технологии', description: 'Цифровая диагностика, 3D-планирование и современное оборудование для предсказуемого результата.' },
        care: { title: 'Забота', description: 'Внимательное отношение с первого визита — мы создаём атмосферу доверия и комфорта для каждого пациента.' }
      }
    },
    benefits: {
      anxiety: { title: 'Лечение без тревоги', description: 'Седация и продуманный протокол комфорта — вы расслабляетесь, а мы берём на себя всё остальное. Никакого страха, только спокойствие.' },
      warranty: { title: 'Гарантия на импланты', description: 'Пожизненная гарантия производителя на имплантационные системы. Мы работаем только с проверенными брендами мирового уровня.' }
    },
    reviews: {
      title: 'Отзывы пациентов',
      subtitle: 'Доверие, подтверждённое результатами',
      stats: { rating: 'рейтинг', reviews: 'отзывов', approach: 'индивидуальный подход' },
      items: {
        ziya: { text: 'Профессионализм и внимательное отношение с самого первого визита. Чувствуешь, что здесь действительно заботятся о пациенте.' },
        fariz: { text: 'Доктора Закир и Эльвира провели имплантацию без единого неприятного момента. Всё чётко, спокойно и на высшем уровне.' },
        tata: { text: 'Установили 9 имплантов на нижней челюсти — комфортно и абсолютно безболезненно. Результат превзошёл ожидания.' }
      }
    },
    footer: { tagline: 'Премиальная стоматология в сердце Баку', address: 'Xan Şuşinski, Bakı 1022', phone: '050 863 66 88', hours: 'Открыто · Закрывается в 18:00', rights: '© 2026 One Dent. Все права защищены.' },
    modal: { title: 'Запись на приём', name: 'Имя', phone: 'Телефон', service: 'Желаемая услуга', comment: 'Комментарий', submit: 'Отправить в WhatsApp', serviceOptions: { consultation: 'Консультация', implants: 'Имплантация', veneers: 'Виниры / реставрация', aligners: 'Элайнеры', hygiene: 'Профессиональная гигиена' } }
  },
  en: {
    nav: { services: 'Services', philosophy: 'Philosophy', care: 'Care', reviews: 'Reviews', contacts: 'Contacts', book: 'Book Now' },
    hero: { description: 'Premium dentistry in Baku — precision, aesthetics, and care for every smile from the very first visit.', hours: 'Open · Closes at 6:00 PM', bookCta: 'Book an Appointment', servicesCta: 'Our Services' },
    services: {
      title: 'Our Services',
      subtitle: 'Tailored solutions for the health and beauty of your smile',
      items: {
        implants: { title: 'Dental Implants', description: 'Tooth restoration with a lifetime manufacturer warranty. Painless and precise to the micron.', cta: 'Learn More' },
        veneers: { title: 'Artistic Restoration', description: 'Veneers and aesthetic restoration — a natural smile crafted with jeweler-level precision.', cta: 'Learn More' },
        aligners: { title: 'Clear Aligner Orthodontics', description: 'Invisible teeth alignment without braces. Comfortable, discreet, with predictable results.', cta: 'Learn More' },
        hygiene: { title: 'Professional Hygiene', description: 'Deep cleaning, polishing, and prevention — the foundation of dental health and a fresh smile.', cta: 'Learn More' }
      }
    },
    philosophy: {
      title: 'Our Philosophy',
      subtitle: 'Three principles behind every appointment',
      items: {
        experience: { title: 'Experience', description: 'A team of doctors with years of practice and hundreds of successful cases — from simple hygiene to complex implants.' },
        precision: { title: 'Precision & Technology', description: 'Digital diagnostics, 3D planning, and modern equipment for predictable results.' },
        care: { title: 'Care', description: 'Thoughtful attention from the first visit — we create a reassuring and comfortable atmosphere for each patient.' }
      }
    },
    benefits: {
      anxiety: { title: 'Treatment Without Anxiety', description: 'Sedation and a thoughtfully designed comfort protocol help you relax while we take care of everything else. No fear, only calm.' },
      warranty: { title: 'Implant Warranty', description: 'A lifetime manufacturer warranty on implant systems. We work only with trusted global brands.' }
    },
    reviews: {
      title: 'Patient Reviews',
      subtitle: 'Trusted by the results we deliver',
      stats: { rating: 'rating', reviews: 'reviews', approach: 'personalized approach' },
      items: {
        ziya: { text: 'Professionalism and attentive care from the very first visit. You feel like they genuinely care about the patient.' },
        fariz: { text: 'Doctors Zakir and Elvira performed the implant procedure without a single uncomfortable moment. Everything was clear, calm, and top-level.' },
        tata: { text: 'We installed 9 implants on the lower jaw — comfortably and completely painlessly. The result exceeded expectations.' }
      }
    },
    footer: { tagline: 'Premium dentistry in the heart of Baku', address: 'Xan Şuşinski, Bakı 1022', phone: '050 863 66 88', hours: 'Open · Closes at 6:00 PM', rights: '© 2026 One Dent. All rights reserved.' },
    modal: { title: 'Book an Appointment', name: 'Name', phone: 'Phone', service: 'Preferred Service', comment: 'Comment', submit: 'Send to WhatsApp', serviceOptions: { consultation: 'Consultation', implants: 'Implants', veneers: 'Veneers / restoration', aligners: 'Aligners', hygiene: 'Professional hygiene' } }
  },
  az: {
    nav: { services: 'Xidmətlər', philosophy: 'Fəlsəfə', care: 'Qeyri', reviews: 'Rəylər', contacts: 'Əlaqə', book: 'Qeydiyyat' },
    hero: { description: 'Bakıda premium stomatologiya — hər bir gülüş üçün dəqiqlik, estetika və diqqət.', hours: 'Açıq · Saat 18:00-da bağlanır', bookCta: 'Qəbul üçün qeydiyyat', servicesCta: 'Xidmətlərimiz' },
    services: {
      title: 'Xidmətlərimiz',
      subtitle: 'Gülüşünüzün sağlamlığı və gözəlliyi üçün fərdiləşdirilmiş həllər',
      items: {
        implants: { title: 'İmplantlar', description: 'İstehsalçının ömürlük zəmanəti ilə diş bərpası. Ağrısız və mikron dərəcəsində dəqiq.', cta: 'Ətraflı' },
        veneers: { title: 'Bədii restavrasiya', description: 'Venerlər və estetik restavrasiya — incə dəqiqliklə yaradılan təbii gülüş.', cta: 'Ətraflı' },
        aligners: { title: 'Eylaynerlə ortodontiya', description: 'Braketlərsiz dişlərin görünməz düzəldilməsi. Rahat, diskret və proqnozlaşdırılan nəticə.', cta: 'Ətraflı' },
        hygiene: { title: 'Peşəkar gigiyena', description: 'Dərin təmizləmə, cilalama və profilaktika — diş sağlamlığının və gülüşün təmiri üçün əsas.', cta: 'Ətraflı' }
      }
    },
    philosophy: {
      title: 'Klinikanın fəlsəfəsi',
      subtitle: 'Hər bir qəbulun əsasını təşkil edən üç prinsip',
      items: {
        experience: { title: 'Təcrübə', description: 'İllər boyu təcrübəyə və yüzlərlə uğurlu işə malik həkimlər komandası — sadə gigiyenadan mürəkkəb implantlara qədər.' },
        precision: { title: 'Dəqiqlik və texnologiya', description: 'Proqnozlaşdırılan nəticə üçün rəqəmsal diaqnostika, 3D planlaşdırma və müasir avadanlıq.' },
        care: { title: 'Qeyri', description: 'İlk ziyarətdən başlayaraq diqqətli yanaşma — hər bir xəstəyə inam və rahatlıq atmosferi yaradırıq.' }
      }
    },
    benefits: {
      anxiety: { title: 'Narahatlıqsız müalicə', description: 'Sedasiya və diqqətlə planlaşdırılmış rahatlıq protokolu — siz rahatlayırsınız, biz isə qalanı öz üzərimizə götürürük.' },
      warranty: { title: 'İmplant zəmanəti', description: 'İmplant sistemləri üçün istehsalçının ömürlük zəmanəti. Biz yalnız etibarlı dünya brendləri ilə işləyirik.' }
    },
    reviews: {
      title: 'Pasiyent rəyləri',
      subtitle: 'Nəticələrimizlə təsdiqlənən etimad',
      stats: { rating: 'reytinq', reviews: 'rəy', approach: 'fərdiləşdirilmiş yanaşma' },
      items: {
        ziya: { text: 'İlk ziyarətdən başlayaraq peşəkarlıq və diqqətli yanaşma. Burada həqiqətən xəstəyə qayğı göstərildiyini hiss edirsən.' },
        fariz: { text: 'Dr. Zakir və Elvira implant əməliyyatını heç bir narahatlıq olmadan keçirdilər. Hər şey aydın, sakit və yüksək səviyyədə idi.' },
        tata: { text: 'Aşağı çənədə 9 implant quraşdırdıq — rahat və tam ağrısız. Nəticə gözləntiləri üstələyib.' }
      }
    },
    footer: { tagline: 'Bakının mərkəzində premium stomatologiya', address: 'Xan Şuşinski, Bakı 1022', phone: '050 863 66 88', hours: 'Açıq · Saat 18:00-da bağlanır', rights: '© 2026 One Dent. Bütün hüquqlar qorunur.' },
    modal: { title: 'Qəbul üçün qeydiyyat', name: 'Ad', phone: 'Telefon', service: 'İstədiyiniz xidmət', comment: 'Şərh', submit: 'WhatsApp-a göndər', serviceOptions: { consultation: 'Konsultasiya', implants: 'İmplantlar', veneers: 'Venerlər / restavrasiya', aligners: 'Eylaynerlər', hygiene: 'Peşəkar gigiyena' } }
  }
};

const state = { locale: 'ru' };
const modal = document.getElementById('appointmentModal');
const form = document.getElementById('appointmentForm');
const serviceSelect = document.getElementById('serviceSelect');
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const topbar = document.querySelector('.topbar');

function getValue(obj, path) {
  return path.split('.').reduce((acc, key) => acc?.[key], obj);
}

function applyTranslations(locale) {
  const t = translations[locale];
  document.documentElement.lang = locale === 'az' ? 'az' : locale === 'en' ? 'en' : 'ru';
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = getValue(t, el.dataset.i18n);
    if (value) el.textContent = value;
  });

  const options = [
    { value: 'consultation', label: t.modal.serviceOptions.consultation },
    { value: 'implants', label: t.modal.serviceOptions.implants },
    { value: 'veneers', label: t.modal.serviceOptions.veneers },
    { value: 'aligners', label: t.modal.serviceOptions.aligners },
    { value: 'hygiene', label: t.modal.serviceOptions.hygiene }
  ];
  if (serviceSelect) {
    serviceSelect.innerHTML = options.map((opt) => `<option value="${opt.value}">${opt.label}</option>`).join('');
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.locale === locale);
  });
}

function openModal() {
  if (modal) {
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal() {
  if (modal) {
    modal.classList.add('hidden');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

function buildWhatsAppLink(message) {
  return `https://wa.me/994508636688?text=${encodeURIComponent(message)}`;
}

function animateValue(el) {
  const target = Number(el.dataset.value || 0);
  const suffix = el.dataset.suffix || '';
  const duration = 1400;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target % 1 === 0 ? Math.round(eased * target) : (eased * target).toFixed(1);
    el.textContent = `${value}${suffix}`;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function setupObservers() {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateValue(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach((counter) => observer.observe(counter));
}

document.querySelectorAll('.open-modal-btn').forEach((button) => {
  button.addEventListener('click', openModal);
});

if (document.getElementById('closeModalBtn')) {
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
}

if (modal) {
  modal.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
}

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const locale = state.locale;
    const t = translations[locale].modal;
    const message = [
      locale === 'en' ? 'Hello! I would like to book an appointment at One Dent.' : locale === 'az' ? 'Salam! One Dent-də qəbul üçün qeydiyyat etmək istəyirəm.' : 'Здравствуйте! Хочу записаться на приём в One Dent.',
      '',
      `${t.name}: ${formData.get('name')}`,
      `${t.phone}: ${formData.get('phone')}`,
      `${t.service}: ${serviceSelect ? serviceSelect.options[serviceSelect.selectedIndex].text : ''}`,
      formData.get('comment') ? `${t.comment}: ${formData.get('comment')}` : ''
    ].filter(Boolean).join('\n');
    window.open(buildWhatsAppLink(message), '_blank', 'noopener,noreferrer');
    closeModal();
    form.reset();
  });
}

document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.locale = btn.dataset.locale;
    applyTranslations(state.locale);
  });
});

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

document.querySelectorAll('.mobile-nav a, .mobile-nav button').forEach((link) => {
  link.addEventListener('click', () => mobileMenu?.classList.remove('open'));
});

window.addEventListener('scroll', () => {
  topbar?.classList.toggle('scrolled', window.scrollY > 40);
});

applyTranslations(state.locale);
setupObservers();
