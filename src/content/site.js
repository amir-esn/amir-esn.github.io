export const EMAIL = 'amirhosainesnaasharan@gmail.com';
export const GITHUB = 'https://github.com/amirhoseinesnaasharan';
export const GITHUB_REPOS = 'https://github.com/amirhoseinesnaasharan?tab=repositories';
// Set to '' to hide the freelance-platform link.
export const PONISHA = 'https://ponisha.ir/profile/amiresn';
export const PHOTO = '/images/profile.jpg'; // GitHub profile photo, stored locally (320 px)
export const PHOTO_LARGE = '/images/profile-lg.jpg'; // same photo, larger copy from GitHub (460 px)
export const TELEGRAM = { handle: '@amiresn1999', url: 'https://t.me/amiresn1999' };

// All visible text of the site. Persian was written first; English carries the same meaning in natural English.
// Both languages must define exactly the same keys (checked by tests/unit/site.test.js).
export const ui = {
  en: {
    name: 'Amirhosein Esnaasharan',
    role: 'Software Developer',
    seo: {
      title: 'Amirhosein Esnaasharan | Software Developer: Business Software, Full-Stack & AI',
      description: 'Full-stack, React, Django and Python developer building CRM and ERP software, Excel dashboards, business automation and AI tools. Open for freelance work.',
      suffix: 'By Amirhosein Esnaasharan, software developer.',
      knows: ['Full-stack development', 'React', 'Django', 'Python', 'Artificial intelligence', 'CRM software', 'ERP software', 'Business automation', 'Excel dashboards', 'Business intelligence', 'Enterprise messaging'],
    },
    nav: { top: 'Home', products: 'Products', projects: 'Projects', services: 'Services', about: 'About', contact: 'Contact' },
    menu: 'Menu', closeMenu: 'Close menu', skip: 'Skip to content', cta: 'Work with me', switchLang: 'نسخه فارسی',
    hero: {
      hello: 'Hi, I’m Amirhosein.',
      title: 'Software developer building practical tools for businesses',
      text: 'I build software that helps businesses simplify their workflows and keep day-to-day operations organized: from sales and inventory systems to automation and AI.',
      primary: 'Let’s discuss your project',
      secondary: 'Explore my work',
      areas: ['Business software', 'Automation', 'Full-stack development', 'AI solutions'],
      photoAlt: 'Amirhosein Esnaasharan',
    },
    products: {
      eyebrow: 'Products',
      title: 'Software products and solutions',
      intro: 'Tools I’ve built around the real, everyday needs of businesses.',
      details: 'View details', demo: 'Open live demo', request: 'Request a demo', showcase: 'Showcase on GitHub',
      forWho: 'Made for', privateNote: 'The source code is private. I can show it in an online session.',
    },
    services: {
      eyebrow: 'Services',
      title: 'How I can help',
      intro: 'From a small custom tool to a complete system, we can find an approach that fits your business.',
    },
    projects: {
      eyebrow: 'Open source',
      title: 'Technical and research projects',
      intro: 'Experiments and study projects with public code on GitHub.',
      all: 'See all projects on GitHub', details: 'Details', code: 'Code',
    },
    process: {
      eyebrow: 'Process',
      title: 'How we’ll work together',
      intro: 'From the first conversation to the finished software, we move forward together so the result fits what you need.',
      steps: [
        ['Getting to know you', 'We start with a relaxed conversation about your needs, your ideas and how your business runs today.'],
        ['Planning the project', 'Based on what you need, we agree on the features, a timeline and the estimated cost.'],
        ['Design and development', 'We review early versions together along the way, so the software stays close to what you have in mind.'],
        ['Delivery and support', 'When the software is ready, I hand it over and, if you’d like, help your team get comfortable with it.'],
      ],
    },
    about: {
      eyebrow: 'About me',
      title: 'A little about me',
      text: [
        'I’m Amirhosein, a software developer who enjoys building tools that solve real problems. Most of my work is software that businesses use every day: sales and inventory systems, CRM and ERP, management dashboards and automation tools.',
        'I work across React front ends, Django back ends, Python, Excel and image processing, and choose whatever fits the problem and the people who will use it. I care that the final result works well and also feels simple to use.',
      ],
      available: 'Available for freelance and remote projects',
      areasTitle: 'What I work on',
      areas: ['Business software (CRM, ERP, sales)', 'Process automation', 'Full-stack web development', 'AI, OCR and computer vision', 'Dashboards and business intelligence'],
      techTitle: 'Main technologies', techGroups: { web: 'Web', ai: 'AI and data science', data: 'Reporting' },
      educationTitle: 'Education',
      education: ['M.Sc. student, Artificial Intelligence and Robotics', 'B.Sc., Computer Engineering', 'Harvard CS50 courses'],
      contact: 'Get in touch',
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      intro: 'Short answers to the questions people usually ask before we start.',
      items: [
        ['What kind of projects do you take on?', 'Mostly business software: sales and inventory systems, CRM and ERP, management dashboards, web applications, process automation, and AI or image-processing projects.'],
        ['Can you build custom software for my business?', 'Yes. If ready-made tools don’t match the way you work, we can design software around your own processes.'],
        ['How are the cost and timeline worked out?', 'They depend on the features and how complex the project is. After a short conversation about your needs, I prepare a written proposal with features, a timeline and the cost.'],
        ['Can I see a demo before buying?', 'Yes. The Arya demo is available online, and for the A&H platform and the messaging platform we can go through a demo version together in an online session.'],
        ['Can new features be added later?', 'Yes. The products can be customized, and new features can be planned separately once we’ve looked at what you need.'],
        ['Do you offer support after delivery?', 'Yes, support and fixes after delivery are possible. We agree on the kind and length of support at the start of the project.'],
        ['How do we get started?', 'Send me a message through the form below, by email or on Telegram, with a few lines about your idea or what you need. I’ll get back to you.'],
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s talk about your idea.',
      text: 'If your business needs custom software, or you have an idea for a product, I’d be glad to talk it through with you.',
      start: 'Start a conversation', telegram: 'Message me on Telegram',
      ways: 'Other ways to reach me',
    },
    form: {
      title: 'Send a message',
      name: 'Your name', reach: 'Email or another way to reach you', message: 'A few lines about your project', send: 'Send by email',
      note: 'This opens your email app with your message ready to send. The site itself doesn’t store anything.',
      errors: { name: 'Please add your name.', reach: 'Please add a way to reach you.', message: 'Please write a few words about your project.' },
      opened: 'Your email app should open now. If it doesn’t, you can write to me directly at',
      subject: 'Project enquiry',
    },
    footer: { tagline: 'Software developer: business software, automation and AI.', rights: 'All rights reserved.', top: 'Back to top' },
    productLabel: 'Commercial software', caseLabel: 'Product', viewProduct: 'View product',
    productSections: { overview: 'Overview', problems: 'What it solves', solution: 'How it works', audience: 'Made for', chain: 'How an order moves through the system', features: 'Key features', modules: 'Parts of the system', benefits: 'What you get', screenshots: 'Screenshots', tech: 'Technology', deployment: 'Installation', customization: 'Customization', licensing: 'Licensing', demo: 'See a demo' },
    productCta: { demo: 'Request a demo', quote: 'Ask for a quote', licensing: 'Ask about licensing', customization: 'Request customization' },
    productNote: 'Source code, installers and databases are not published. Access is through a private demo or a licence agreement.',
    problem: 'The problem', solution: 'The approach', features: 'Features', tech: 'Technology', architecture: 'How it’s built', value: 'Where it helps', screenshots: 'Screenshots',
    github: 'View on GitHub', live: 'Open interactive demo', similar: 'Ask for something similar', back: 'Back', backProducts: 'All products', backProjects: 'All projects',
    lightbox: { open: 'View larger', close: 'Close', prev: 'Previous image', next: 'Next image' }, orTelegram: 'Or message me on Telegram:',
    notFound: 'This page couldn’t be found', notFoundText: 'The address may have changed. From the home page you can find all products and projects.', home: 'Back to the home page',
    other: 'فارسی', otherLang: 'fa',
  },
  fa: {
    name: 'امیرحسین اثنی‌عشران',
    role: 'توسعه‌دهنده نرم‌افزار',
    seo: {
      title: 'امیرحسین اثنی‌عشران | توسعه‌دهنده نرم‌افزار، طراحی CRM و ERP و اتوماسیون سازمانی',
      description: 'توسعه‌دهنده نرم‌افزار و برنامه‌نویس پایتون: طراحی نرم‌افزار تحت وب، سیستم مدیریت فروش، CRM و ERP، اتوماسیون سازمانی و داشبورد مدیریتی با React و Django.',
      suffix: 'از امیرحسین اثنی‌عشران، توسعه‌دهنده نرم‌افزار.',
      knows: ['توسعه Full-Stack', 'React', 'Django', 'برنامه‌نویسی پایتون', 'هوش مصنوعی', 'CRM', 'ERP', 'اتوماسیون سازمانی', 'داشبورد Excel', 'هوش تجاری', 'سامانه پیام‌رسان سازمانی'],
    },
    nav: { top: 'خانه', products: 'محصولات', projects: 'پروژه‌ها', services: 'خدمات', about: 'درباره من', contact: 'تماس' },
    menu: 'منو', closeMenu: 'بستن منو', skip: 'رفتن به محتوای اصلی', cta: 'شروع همکاری', switchLang: 'English version',
    hero: {
      hello: 'سلام، من امیرحسین هستم.',
      title: 'توسعه‌دهنده نرم‌افزار و سازنده ابزارهای کاربردی برای کسب‌وکارها',
      text: 'نرم‌افزارهایی می‌سازم که به کسب‌وکارها کمک می‌کنند کارهای روزمره‌شان را ساده‌تر، سریع‌تر و منظم‌تر پیش ببرند؛ از سیستم فروش و انبار تا اتوماسیون و هوش مصنوعی.',
      primary: 'گفت‌وگو درباره پروژه',
      secondary: 'مشاهده نمونه‌کارها',
      areas: ['نرم‌افزار کسب‌وکار', 'اتوماسیون', 'توسعه Full-Stack', 'راهکارهای هوش مصنوعی'],
      photoAlt: 'امیرحسین اثنی‌عشران',
    },
    products: {
      eyebrow: 'محصولات',
      title: 'محصولات و راهکارهای نرم‌افزاری',
      intro: 'نرم‌افزارها و ابزارهایی که با تمرکز بر نیازهای واقعی و روزمره کسب‌وکارها ساخته‌ام.',
      details: 'مشاهده جزئیات', demo: 'مشاهده دمو', request: 'درخواست دمو', showcase: 'معرفی در GitHub',
      forWho: 'مناسب برای', privateNote: 'کد این پروژه خصوصی است و نسخه نمایشی را در یک جلسه آنلاین نشان می‌دهم.',
    },
    services: {
      eyebrow: 'خدمات',
      title: 'چطور می‌توانم به شما کمک کنم؟',
      intro: 'از یک ابزار اختصاصی کوچک تا یک سامانه کامل؛ با هم راهکاری پیدا می‌کنیم که با نیاز کسب‌وکارتان جور باشد.',
    },
    projects: {
      eyebrow: 'متن‌باز',
      title: 'پروژه‌های فنی و پژوهشی',
      intro: 'پروژه‌های آزمایشی و مطالعاتی که کدشان در GitHub در دسترس است.',
      all: 'مشاهده همه پروژه‌ها در GitHub', details: 'جزئیات', code: 'کد',
    },
    process: {
      eyebrow: 'روند همکاری',
      title: 'مسیر همکاری ما',
      intro: 'از اولین گفت‌وگو تا آماده شدن نرم‌افزار، در کنار هم پیش می‌رویم تا نتیجه با نیازهای شما هماهنگ باشد.',
      steps: [
        ['آشنایی و گفت‌وگو', 'با یک گفت‌وگوی دوستانه شروع می‌کنیم تا با نیازها، ایده‌ها و شرایط کسب‌وکار شما آشنا شوم.'],
        ['برنامه‌ریزی پروژه', 'براساس نیازهای شما، امکانات، زمان‌بندی و هزینه پیشنهادی پروژه را با هم مشخص می‌کنیم.'],
        ['طراحی و توسعه', 'در طول توسعه، نسخه‌های اولیه را با هم بررسی می‌کنیم تا نرم‌افزار به نتیجه موردنظر شما نزدیک‌تر شود.'],
        ['تحویل و همراهی', 'پس از آماده شدن نرم‌افزار، آن را تحویل می‌دهم و در صورت نیاز، برای آشنایی تیم شما با امکاناتش همراهتان هستم.'],
      ],
    },
    about: {
      eyebrow: 'درباره من',
      title: 'کمی درباره من',
      text: [
        'من امیرحسین هستم؛ توسعه‌دهنده نرم‌افزار و علاقه‌مند به ساختن ابزارهایی که مسائل واقعی را حل می‌کنند. بیشتر کارهایم نرم‌افزارهایی است که کسب‌وکارها هر روز با آن‌ها کار می‌کنند: سیستم فروش و انبار، CRM و ERP، داشبورد مدیریتی و ابزارهای اتوماسیون.',
        'با React، Django، پایتون، Excel و پردازش تصویر کار می‌کنم و ابزاری را انتخاب می‌کنم که با مسئله و کاربرانش جور باشد. برایم مهم است که نتیجه نهایی علاوه بر عملکرد درست، ساده و راحت باشد.',
      ],
      available: 'آماده همکاری پروژه‌ای و دورکاری',
      areasTitle: 'حوزه‌های کاری',
      areas: ['نرم‌افزار کسب‌وکار (CRM، ERP و فروش)', 'اتوماسیون فرایندها', 'توسعه وب Full-Stack', 'هوش مصنوعی، OCR و بینایی ماشین', 'داشبورد مدیریتی و هوش تجاری'],
      techTitle: 'فناوری‌های اصلی', techGroups: { web: 'وب', ai: 'هوش مصنوعی و علم داده', data: 'گزارش‌گیری' },
      educationTitle: 'تحصیلات',
      education: ['دانشجوی کارشناسی ارشد هوش مصنوعی و رباتیک', 'کارشناسی مهندسی کامپیوتر', 'دوره‌های CS50 دانشگاه هاروارد'],
      contact: 'ارتباط با من',
    },
    faq: {
      eyebrow: 'پرسش‌های متداول',
      title: 'سؤالات متداول',
      intro: 'پاسخ کوتاه به سؤال‌هایی که معمولاً پیش از شروع همکاری مطرح می‌شود.',
      items: [
        ['چه نوع پروژه‌هایی انجام می‌دهید؟', 'بیشتر روی نرم‌افزارهای کسب‌وکار کار می‌کنم: سیستم فروش و انبار، CRM و ERP، داشبوردهای مدیریتی، وب‌اپلیکیشن، اتوماسیون فرایندها و پروژه‌های هوش مصنوعی و پردازش تصویر.'],
        ['امکان توسعه نرم‌افزار اختصاصی وجود دارد؟', 'بله. اگر ابزارهای آماده با روال کاری شما جور نیست، می‌توانیم نرم‌افزاری متناسب با فرایندهای خودتان طراحی کنیم.'],
        ['هزینه و زمان پروژه چطور مشخص می‌شود؟', 'به امکانات و پیچیدگی پروژه بستگی دارد. بعد از یک گفت‌وگوی کوتاه و آشنایی با نیازهایتان، پیشنهادی مکتوب شامل امکانات، زمان‌بندی و هزینه آماده می‌کنم.'],
        ['می‌توانم قبل از خرید، دموی نرم‌افزار را ببینم؟', 'بله. دموی آریا به‌صورت آنلاین در دسترس است و برای سامانه A&H و پیام‌رسان سازمانی، نسخه نمایشی را در یک جلسه آنلاین با هم مرور می‌کنیم.'],
        ['امکان اضافه کردن امکانات جدید وجود دارد؟', 'بله. محصولات قابل سفارشی‌سازی هستند و امکانات تازه را می‌توان بعد از بررسی نیازتان، جداگانه برنامه‌ریزی کرد.'],
        ['بعد از تحویل پروژه، پشتیبانی هم دارید؟', 'بله، پشتیبانی و رفع اشکال بعد از تحویل ممکن است. نوع و مدت پشتیبانی را در ابتدای همکاری با هم مشخص می‌کنیم.'],
        ['چطور می‌توانیم همکاری را شروع کنیم؟', 'کافی است از فرم پایین صفحه، ایمیل یا تلگرام پیام بدهید و چند خط درباره ایده یا نیازتان بنویسید. پیامتان را می‌خوانم و جواب می‌دهم.'],
      ],
    },
    contact: {
      eyebrow: 'تماس',
      title: 'بیایید درباره ایده شما صحبت کنیم.',
      text: 'اگر برای کسب‌وکارتان به یک نرم‌افزار اختصاصی نیاز دارید یا ایده‌ای برای ساخت یک محصول در ذهن دارید، خوشحال می‌شوم درباره‌اش با هم صحبت کنیم.',
      start: 'شروع گفت‌وگو', telegram: 'ارتباط در تلگرام',
      ways: 'راه‌های دیگر ارتباط',
    },
    form: {
      title: 'ارسال پیام',
      name: 'نام شما', reach: 'ایمیل یا راه ارتباطی', message: 'چند خط درباره پروژه‌تان', send: 'ارسال با ایمیل',
      note: 'با زدن این دکمه، برنامه ایمیل دستگاه شما با متن پیام باز می‌شود. این سایت اطلاعاتی ذخیره نمی‌کند.',
      errors: { name: 'لطفاً نامتان را بنویسید.', reach: 'لطفاً یک راه ارتباطی بنویسید.', message: 'لطفاً چند کلمه درباره پروژه‌تان بنویسید.' },
      opened: 'برنامه ایمیل شما باید الان باز شده باشد. اگر باز نشد، می‌توانید مستقیم به این نشانی پیام بدهید:',
      subject: 'درخواست همکاری',
    },
    footer: { tagline: 'توسعه‌دهنده نرم‌افزار: نرم‌افزار کسب‌وکار، اتوماسیون و هوش مصنوعی.', rights: 'همه حقوق محفوظ است.', top: 'بازگشت به بالا' },
    productLabel: 'نرم‌افزار تجاری', caseLabel: 'محصول', viewProduct: 'مشاهده محصول',
    productSections: { overview: 'معرفی', problems: 'چه مشکلی را حل می‌کند؟', solution: 'چطور کار می‌کند؟', audience: 'مناسب برای', chain: 'مسیر یک سفارش در سامانه', features: 'قابلیت‌های کلیدی', modules: 'بخش‌های سامانه', benefits: 'چه چیزی به دست می‌آورید؟', screenshots: 'تصاویر نرم‌افزار', tech: 'فناوری‌ها', deployment: 'نصب و راه‌اندازی', customization: 'سفارشی‌سازی', licensing: 'مجوز استفاده', demo: 'دیدن نسخه نمایشی' },
    productCta: { demo: 'درخواست دمو', quote: 'استعلام قیمت', licensing: 'پرسش درباره لایسنس', customization: 'درخواست سفارشی‌سازی' },
    productNote: 'کد منبع، فایل نصب و دیتابیس منتشر نمی‌شوند. دسترسی از طریق دموی خصوصی یا قرارداد لایسنس فراهم می‌شود.',
    problem: 'مسئله', solution: 'راهکار', features: 'امکانات', tech: 'فناوری‌ها', architecture: 'ساختار', value: 'کاربرد', screenshots: 'تصاویر',
    github: 'مشاهده در GitHub', live: 'مشاهده دموی تعاملی', similar: 'درخواست پروژه مشابه', back: 'بازگشت', backProducts: 'همه محصولات', backProjects: 'همه پروژه‌ها',
    lightbox: { open: 'نمایش بزرگ‌تر', close: 'بستن', prev: 'تصویر قبلی', next: 'تصویر بعدی' }, orTelegram: 'یا در تلگرام پیام بدهید:',
    notFound: 'این صفحه پیدا نشد', notFoundText: 'ممکن است نشانی تغییر کرده باشد. از صفحه اصلی می‌توانید همه محصولات و پروژه‌ها را ببینید.', home: 'بازگشت به صفحه اصلی',
    other: 'English', otherLang: 'en',
  },
};

// Technologies shown in "About". Plain names, no proficiency percentages.
export const tech = [
  { group: 'web', items: ['React.js', 'JavaScript', 'Django', 'Django REST', 'MySQL / SQL', 'Docker'] },
  { group: 'ai', items: ['Python', 'TensorFlow', 'OpenCV', 'scikit-learn', 'OCR'] },
  { group: 'data', items: ['Excel', 'Dashboards', 'Business intelligence'] },
];

// Services: icon id (see components/Icon.jsx), title and a short description.
export const services = [
  { id: 'custom', icon: 'code', en: ['Custom software', 'Software shaped around the way your business already works, for when ready-made tools don’t fit.'], fa: ['توسعه نرم‌افزار اختصاصی', 'نرم‌افزاری متناسب با روال کاری کسب‌وکار شما، برای وقتی که ابزارهای آماده جواب نمی‌دهند.'] },
  { id: 'business', icon: 'layers', en: ['Business management systems', 'CRM, ERP and sales systems that keep customers, orders, stock and reports in one place.'], fa: ['سامانه‌های مدیریت کسب‌وکار', 'CRM، ERP و سیستم مدیریت فروش؛ برای اینکه مشتری، سفارش، انبار و گزارش‌ها یک‌جا باشند.'] },
  { id: 'automation', icon: 'bolt', en: ['Process automation', 'Automating repetitive work such as reports, bookings and data entry, so your team gets time back.'], fa: ['اتوماسیون فرایندها', 'خودکار کردن کارهای تکراری مثل گزارش‌گیری، نوبت‌دهی و ورود داده، تا وقت تیم آزاد شود.'] },
  { id: 'web', icon: 'window', en: ['Web apps and admin panels', 'Web applications and dashboards built with React and Django, with user roles and a mobile layout.'], fa: ['توسعه وب و پنل مدیریتی', 'وب‌اپلیکیشن و پنل مدیریتی با React و Django، همراه با نقش‌های کاربری و نسخه موبایل.'] },
  { id: 'ai', icon: 'eye', en: ['AI and image processing', 'Persian OCR, computer vision and machine learning, starting with a small test on your own data.'], fa: ['هوش مصنوعی و پردازش تصویر', 'OCR فارسی، بینایی ماشین و یادگیری ماشین؛ با شروع از یک آزمایش کوچک روی داده خودتان.'] },
  { id: 'data', icon: 'chart', en: ['Dashboards and data', 'Excel dashboards and business intelligence reports with clear KPIs and useful filters.'], fa: ['داشبورد مدیریتی و تحلیل داده', 'داشبوردهای Excel و گزارش‌های هوش تجاری با شاخص‌های روشن و فیلترهای کاربردی.'] },
];
