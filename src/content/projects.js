// Portfolio entries. Only entries with published: true appear on the site.
//
// kind: 'case-study' (default) gets its own page and must fill every text field below.
// kind: 'product' is commercial software with its own product page (see pages/ProductPage.jsx).
//   Product sections appear only for the fields an entry fills in. spotlight: true = large block on the home page.
// kind: 'private' is shown as a card only: name, card text and a "request a demo" link.
// home: n puts the entry in the products section of the home page, in that order (card, highlights and forWho are used there).
// Screenshots must come from the real project; never use mockups or stock images here.

const repo = (name) => `https://github.com/amirhoseinesnaasharan/${name}`;
const L = (en, fa) => ({ en, fa });
const shot = (src, en, fa) => ({ src, caption: L(en, fa) });

export const projects = [
  {
    slug: 'arya-trade-management', published: true, home: 3, categories: ['excel'],
    card: L('A sales, inventory and receivables system in Excel, with no macros and a Persian management dashboard.', 'سیستم فروش، انبار و مطالبات در Excel، بدون ماکرو و با داشبورد مدیریتی فارسی.'),
    highlights: L(['Dashboard with 12 KPIs and 6 filters', 'Stock levels and reorder suggestions', 'Receivables ageing and a printable invoice'], ['داشبورد با ۱۲ شاخص و ۶ فیلتر', 'موجودی انبار و پیشنهاد خرید', 'سنی‌بندی مطالبات و فاکتور چاپی']),
    forWho: L('Trading, wholesale and distribution businesses', 'بازرگانی، عمده‌فروشی و شرکت‌های پخش'),
    name: L('Arya Trade Management System', 'سیستم مدیریت تجارت آریا'),
    status: L('Excel product · demo data', 'محصول Excel · داده نمایشی'),
    summary: L('Sales, inventory and receivables in one Excel workbook, with a Persian management dashboard.', 'فروش، انبار و مطالبات در یک فایل Excel، با داشبورد مدیریتی فارسی.'),
    problem: L('When sales, stock and payments live in separate files, the same numbers are typed again and again and slowly stop matching.', 'وقتی فروش، انبار و دریافت‌ها در فایل‌های جدا نگهداری می‌شوند، اعداد بارها دوباره تایپ می‌شوند و کم‌کم با هم نمی‌خوانند.'),
    solution: L('Each transaction is entered once; balances, stock and reports are calculated from it.', 'هر رویداد یک بار ثبت می‌شود و مانده، موجودی و گزارش‌ها از آن محاسبه می‌شوند.'),
    facts: [['22', L('worksheets', 'برگه')], ['10', L('charts', 'نمودار')], ['12', L('KPI cards', 'کارت شاخص')], ['6', L('dashboard filters', 'فیلتر داشبورد')]],
    features: L(
      ['Orders and a printable invoice', 'Receivables with ageing and credit limits', 'Stock levels and reorder suggestions', 'Estimated monthly operating profit', 'Input checks on every transaction table', 'No macros'],
      ['سفارش و فاکتور چاپی', 'مطالبات با سنی‌بندی و سقف اعتبار', 'موجودی و پیشنهاد خرید', 'سود عملیاتی برآوردی ماهانه', 'کنترل ورود داده در همه جدول‌ها', 'بدون ماکرو']),
    tech: ['Microsoft Excel', 'Structured tables', 'SUMIFS / INDEX-MATCH', 'Data validation', 'Jalali calendar'],
    architecture: L('Master data → transaction tables → derived balances → calculation sheet → dashboard and reports.', 'داده پایه ← جدول رویدادها ← مانده‌های محاسبه‌شده ← برگه محاسبات ← داشبورد و گزارش.'),
    value: L('Suited to trading, wholesale and distribution teams that need one view of sales, stock and receivables. It is not double-entry accounting.', 'برای شرکت‌های بازرگانی، عمده‌فروشی و پخش که می‌خواهند فروش، انبار و مطالبات را یک‌جا ببینند. این فایل نرم‌افزار حسابداری دوطرفه نیست.'),
    imageNote: L('Rendered from the actual workbook with LibreOffice, using demo data.', 'تصاویر از خود فایل و با داده نمایشی تهیه شده‌اند.'),
    images: [
      shot('/images/arya/02-kpi-cards.png', 'Dashboard filters and KPI cards', 'فیلترها و کارت‌های شاخص داشبورد'),
      shot('/images/arya/03-sales-charts.png', 'Sales charts by month, category and product', 'نمودارهای فروش ماهانه، دسته و کالا'),
      shot('/images/arya/04-inventory.png', 'Inventory with stock status', 'موجودی انبار و وضعیت هر کالا'),
      shot('/images/arya/05-operating-pnl.png', 'Estimated monthly operating profit', 'سود عملیاتی برآوردی ماهانه'),
      shot('/images/arya/06-invoice.png', 'Printable A4 invoice', 'فاکتور چاپی A4'),
    ],
    cover: '/images/arya/featured.png', // dashboard top: KPI cards and the first charts, rendered from the workbook
    github: repo('arya-trade-management-showcase'), demo: '/demo/',
  },
  {
    // Commercial product. Everything below comes from the A&H product document and its screenshots.
    // Prices and licence terms are deliberately not stated: they are agreed per customer.
    slug: 'ah-enterprise-platform', published: true, kind: 'product', spotlight: true, home: 1, categories: ['fullstack', 'automation'],
    card: L('A Persian ERP and CRM for customers, orders, stock and invoices, where every figure can be traced back to the document it came from.', 'ERP و CRM فارسی برای مدیریت مشتری، سفارش، انبار و فاکتور؛ هر عدد تا سند اصلی‌اش قابل پیگیری است.'),
    highlights: L(['Stock reservation and partial delivery for every order', 'Invoices only from order lines, never above what remains', 'Receivables ageing, cheques and management reports'], ['رزرو موجودی و تحویل جزئی برای هر سفارش', 'صدور فاکتور فقط از اقلام سفارش، بدون بیش‌فاکتور', 'سن حساب‌ها، مدیریت چک و گزارش‌های مدیریتی']),
    forWho: L('Distribution, trading and manufacturing teams of about 10 to 200 people', 'شرکت‌های پخش، بازرگانی و تولیدی حدود ۱۰ تا ۲۰۰ نفره'),
    name: L('A&H Enterprise Platform', 'سامانه یکپارچه A&H'),
    status: L('Commercial Software · ERP + CRM + HRM', 'نرم‌افزار تجاری · ERP + CRM + HRM'),
    summary: L('A Persian ERP and CRM where every stock figure and invoice can be traced back to the order it came from.', 'ERP و CRM فارسی که هر عدد موجودی و هر فاکتور را تا سفارش اصلی‌اش قابل ردیابی می‌کند.'),
    overview: L(
      ['A&H brings customers, sales, orders, stock, invoices, cheques, tasks and internal communication into one Persian, right-to-left system with Jalali dates.',
       'Most management software tells you stock is 120 tons. A&H shows how it became 120 tons, how much is reserved for which order, how much has been delivered, and which order line each invoice came from.',
       'It is built for organizations of roughly 10 to 200 people that move physical goods, sell on credit and have more than one person working on a case: distribution and trading, contracting, small and medium manufacturers, technical service teams, and companies that do not want financial and customer data on a third-party server. A one-person shop that only needs a till and simple invoices does not need it.'],
      ['A&H مشتری، فروش، سفارش، انبار، فاکتور، چک، وظایف و ارتباطات داخلی را در یک سامانه فارسی، راست‌چین و با تاریخ شمسی جمع می‌کند.',
       'بیشتر نرم‌افزارهای مدیریت می‌گویند موجودی ۱۲۰ تن است. A&H نشان می‌دهد این ۱۲۰ تن چگونه به دست آمده، چه مقدارش برای کدام سفارش رزرو شده، چقدرش تحویل شده و هر فاکتور از کدام قلم سفارش صادر شده است.',
       'برای سازمان‌های حدود ۱۰ تا ۲۰۰ نفره‌ای ساخته شده که کالای فیزیکی جابه‌جا می‌کنند، اعتباری می‌فروشند و بیش از یک نفر روی هر پرونده کار می‌کند: پخش و بازرگانی، پیمانکاری، تولیدی‌های کوچک و متوسط، تیم‌های خدمات فنی و مجموعه‌هایی که نمی‌خواهند داده مالی و مشتری‌شان روی سرور شخص ثالث باشد. برای کسب‌وکار تک‌نفره‌ای که فقط صندوق و فاکتور ساده می‌خواهد مناسب نیست.']),
    facts: [['50+', L('operational screens', 'صفحه عملیاتی')], ['66', L('data entities', 'موجودیت داده')], ['18', L('separate business permissions', 'سطح دسترسی تجاری')]],
    problems: L(
      [['Stock you cannot trust', 'Stock is corrected by hand without history. When it is wrong, nobody knows when or why.'],
       ['Reserved goods sold twice', 'Goods set aside for one customer still look available and are sold again.'],
       ['Invoices with no source', 'Invoices are issued without a link to an order line, so over-invoicing cannot be controlled.'],
       ['Reports that arrive too late', 'Management reports are compiled by hand and are ready after the decision was needed.'],
       ['Forgotten cheques', 'Cheque due dates live in a notebook, and a bounced cheque is noticed too late.'],
       ['Unclear accountability', 'Nobody can see who changed what, so the same disputes keep coming back.']],
      [['موجودی قابل اعتماد نیست', 'عدد انبار بدون تاریخچه دستی اصلاح می‌شود و وقتی اشتباه شد معلوم نیست کِی و چرا.'],
       ['فروش دوباره کالای رزروشده', 'کالایی که برای یک مشتری کنار گذاشته شده آزاد دیده می‌شود و دوباره فروخته می‌شود.'],
       ['فاکتور بی‌ریشه', 'فاکتور بدون ارتباط با قلم سفارش صادر می‌شود و کنترل بیش‌فاکتور ممکن نیست.'],
       ['گزارش دیرهنگام', 'گزارش مدیریتی دستی ساخته می‌شود و وقتی آماده می‌شود، زمان تصمیم گذشته است.'],
       ['چک فراموش‌شده', 'سررسید چک در دفتر است، نه در سیستم، و برگشت خوردنش دیر معلوم می‌شود.'],
       ['مسئولیت مبهم', 'معلوم نیست چه کسی چه چیزی را تغییر داده و اختلاف‌ها تکرار می‌شوند.']]),
    chain: L(
      [['Stock ledger', 'Every receipt and issue is an immutable record. Stock is calculated, not typed.'],
       ['Reservation', 'Confirming an order locks the goods. Available = on hand − reserved.'],
       ['Delivery', 'The actual issue from the warehouse is posted to the ledger at that moment.'],
       ['Invoice from the order', 'Invoices are created only from order lines, never above the remaining quantity.'],
       ['Full trail', 'Every change is recorded with user, time and reason, and cannot be deleted.']],
      [['دفتر کل موجودی', 'هر ورود و خروج یک سند تغییرناپذیر است. موجودی محاسبه می‌شود، نوشته نمی‌شود.'],
       ['رزرو', 'تأیید سفارش، کالا را قفل می‌کند. قابل فروش = موجود − رزروشده.'],
       ['تحویل', 'خروج واقعی از انبار همان لحظه در دفتر کل ثبت می‌شود.'],
       ['فاکتور از سفارش', 'فاکتور فقط از اقلام سفارش صادر می‌شود و بیش از باقی‌مانده نمی‌شود.'],
       ['ردپای کامل', 'هر تغییر با کاربر، زمان و دلیل ثبت می‌شود و حذف‌شدنی نیست.']]),
    chainNote: L('These rules are enforced in the back-end service layer, not only in the interface, so they also hold through the API.', 'این قواعد در لایه سرویس بک‌اند اجرا می‌شوند، نه فقط در رابط کاربری؛ بنابراین از طریق API هم برقرارند.'),
    features: L(
      ['Stock ledger with full history', 'Stock reservation per order', 'Partial delivery with automatic remaining and shortage', 'Invoices and pro-formas from order lines, with over-invoicing control', 'Customer 360 profile: purchases, open invoices, balance, last conversation and contracts', 'Sales pipeline and salesperson performance', 'Cheques, collections and receivables ageing', 'Tasks, support tickets and team chat', 'Role-based permissions and an audit trail that cannot be deleted', 'Persian RTL interface, Jalali dates and a full mobile layout'],
      ['دفتر کل موجودی با تاریخچه کامل', 'رزرو موجودی برای هر سفارش', 'تحویل جزئی با محاسبه خودکار باقی‌مانده و کسری', 'فاکتور و پیش‌فاکتور از اقلام سفارش با کنترل بیش‌فاکتور', 'پروفایل ۳۶۰ مشتری: خریدها، فاکتورهای باز، مانده‌حساب، آخرین مکالمه و قراردادها', 'قیف فروش و عملکرد کارشناسان', 'چک، وصول و سن حساب‌ها', 'وظایف، تیکت پشتیبانی و چت تیمی', 'دسترسی نقش‌محور و ردپای تغییرات غیرقابل حذف', 'رابط فارسی راست‌چین، تاریخ شمسی و نسخه کامل موبایل']),
    // Module names as they appear in the product menu (see the screenshots).
    modules: [
      [L('Overview', 'نمای کلی'), L(['Dashboard', 'Executive dashboard', 'Customer dashboard', 'Reports'], ['داشبورد', 'داشبورد مدیریتی', 'داشبورد مشتری', 'گزارش‌گیری'])],
      [L('CRM and sales', 'CRM و فروش'), L(['Customers', 'Customer 360 profile', 'Customer segmentation', 'Sales opportunities', 'Pro-formas', 'Sales invoices', 'Salesperson performance'], ['مشتریان', 'پروفایل ۳۶۰ مشتری', 'گریدبندی مشتریان', 'فرصت‌های فروش', 'پیش‌فاکتور', 'فاکتور فروش', 'عملکرد کارشناسان'])],
      [L('Orders and inventory', 'سفارش و انبار'), L(['Orders', 'Stock reservations', 'Warehouses', 'Products'], ['سفارش‌ها', 'رزرو موجودی', 'انبارها', 'محصولات'])],
      [L('ERP and finance', 'ERP و مالی'), L(['Purchasing', 'Suppliers', 'Cheques and transactions', 'Receivables ageing', 'Contracts', 'Files and documents', 'Workflow', 'Approvals'], ['خرید', 'تأمین‌کنندگان', 'مالی و چک‌ها', 'سن حساب‌ها', 'قراردادها', 'فایل‌ها و اسناد', 'گردش کار', 'تأییدها'])],
      [L('Communication', 'ارتباطات'), L(['Customer conversations', 'Correspondence', 'Notifications', 'Chat', 'SMS', 'Bale messenger', 'System announcements'], ['مکالمات مشتری', 'مرکز مکاتبات', 'نوتیفیکیشن‌ها', 'چت', 'پیامک', 'بله', 'اعلان‌های سیستمی'])],
      [L('Operations and HR', 'عملیات و منابع انسانی'), L(['Tasks and calendar', 'Support tickets', 'Organization structure', 'Shift management'], ['وظایف و تقویم', 'تیکت پشتیبانی', 'مدیریت سازمان', 'مدیریت شیفت‌ها'])],
      [L('Administration', 'مدیریت سیستم'), L(['Roles and permission matrix', 'User activity log', 'Database backups'], ['نقش‌ها و ماتریس دسترسی', 'گزارش فعالیت کاربران', 'بکاپ دیتابیس'])],
    ],
    benefits: L(
      [['Stock you can trace', 'Every figure can be followed back to the documents that produced it.'],
       ['No double-selling', 'Reserved goods are not available to other orders.'],
       ['Invoices match deliveries', 'The system will not invoice more than was ordered and remains.'],
       ['Reports without manual totals', 'Period sales, receivables ageing and at-risk cheques are ready at any time.'],
       ['Clear accountability', 'Logins, edits, approvals and deletions are logged with before-and-after values.'],
       ['Your data on your server', 'The system runs on your own infrastructure.']],
      [['موجودی قابل ردیابی', 'هر عدد تا اسنادی که آن را ساخته‌اند قابل پیگیری است.'],
       ['بدون فروش دوباره', 'کالای رزروشده برای سفارش‌های دیگر آزاد نیست.'],
       ['فاکتور مطابق تحویل', 'سیستم بیش از مقدار سفارش و باقی‌مانده فاکتور صادر نمی‌کند.'],
       ['گزارش بدون جمع دستی', 'فروش دوره، سن حساب‌ها و چک‌های در خطر هر لحظه آماده است.'],
       ['مسئولیت شفاف', 'ورود، ویرایش، تأیید و حذف با مقدار قبل و بعد ثبت می‌شود.'],
       ['داده روی سرور خودتان', 'سامانه روی زیرساخت خود شما اجرا می‌شود.']]),
    tech: ['Django', 'React', 'PostgreSQL / MySQL', 'Docker'],
    techNote: L('Role-based access with business permissions separated for creating, approving, reserving, delivering, cancelling and invoicing.', 'دسترسی نقش‌محور با تفکیک مجوزهای ساخت سفارش، تأیید، رزرو، تحویل، لغو و صدور فاکتور.'),
    deployment: L(
      ['On your own server: the whole system starts with Docker.', 'Automatic nightly backups, plus on-demand backup and restore from inside the system.', 'Other hosting arrangements can be discussed.'],
      ['روی سرور خودتان: کل سامانه با Docker راه‌اندازی می‌شود.', 'بکاپ خودکار شبانه، به‌همراه بکاپ فوری و بازیابی از داخل خود سامانه.', 'روش‌های دیگر میزبانی قابل گفت‌وگوست.']),
    customization: L(
      ['Custom fields, business rules and workflows can be defined for your organization.', 'Customization, installation, data migration, training and support are offered as services; scope and fees are agreed per project.'],
      ['فیلد سفارشی، قانون کسب‌وکار و گردش کار برای سازمان شما قابل تعریف است.', 'سفارشی‌سازی، نصب، انتقال داده، آموزش و پشتیبانی به‌صورت خدمت ارائه می‌شود؛ محدوده و هزینه برای هر پروژه توافق می‌شود.']),
    licensing: L(
      ['A&H is commercial software. Its source code is not public and is not distributed.', 'Licence, subscription and support options are offered to each customer after we’ve talked about your needs. Nothing on this page is a price quote.'],
      ['A&H نرم‌افزاری تجاری است و کد منبع آن منتشر یا توزیع نمی‌شود.', 'گزینه‌های لایسنس، اشتراک و پشتیبانی پس از آشنایی با نیاز شما، برای هر مجموعه جداگانه پیشنهاد می‌شود. مطالب این صفحه پیشنهاد قیمت به حساب نمی‌آید.']),
    demoText: L('In a private online session of about 30 minutes, we go through the system together and I show the path from order to invoice with demo data.', 'در یک جلسه آنلاین خصوصی حدوداً ۳۰ دقیقه‌ای، سامانه را با هم مرور می‌کنیم و مسیر سفارش تا فاکتور را با داده نمایشی نشان می‌دهم.'),
    imageNote: L('Real screenshots of the running system with demo data from a fictional steel distributor.', 'تصاویر واقعی از سامانه در حال اجرا با داده نمایشی یک شرکت فرضی پخش آهن‌آلات.'),
    images: [
      shot('/images/ah/01-dashboard.jpg', 'Daily dashboard: what needs action today', 'داشبورد روزانه: کارهایی که امروز اقدام لازم دارند'),
      shot('/images/ah/90-order-detail.jpg', 'Order detail: ordered, reserved, invoiced, delivered and remaining per line', 'جزئیات سفارش: سفارش‌شده، رزرو، فاکتورشده، تحویل‌شده و باقی‌مانده هر قلم'),
      shot('/images/ah/07-stock-reservations.jpg', 'Stock reservations by order and warehouse', 'رزرو موجودی به تفکیک سفارش و انبار'),
      shot('/images/ah/05-pipeline.jpg', 'Sales pipeline', 'قیف فرصت‌های فروش'),
      shot('/images/ah/06-orders.jpg', 'Orders with reservation and delivery status', 'سفارش‌ها با وضعیت رزرو و تحویل'),
      shot('/images/ah/13-aging.jpg', 'Receivables ageing', 'سن حساب‌ها'),
      shot('/images/ah/12-finance.jpg', 'Cheques and collections', 'مدیریت چک‌ها و وصول'),
      shot('/images/ah/18-erp.jpg', 'ERP modules: purchasing, suppliers, contracts, documents, workflow', 'ماژول‌های ERP: خرید، تأمین‌کنندگان، قراردادها، اسناد، گردش کار'),
      shot('/images/ah/14-tasks.jpg', 'Tasks and deadlines', 'مدیریت وظایف و سررسیدها'),
      shot('/images/ah/16-support.jpg', 'Support tickets', 'مرکز تیکت پشتیبانی'),
      shot('/images/ah/17-reports.jpg', 'Reports', 'گزارش‌گیری'),
      shot('/images/ah/20-roles.jpg', 'Roles and permission matrix', 'نقش‌ها و ماتریس دسترسی'),
      shot('/images/ah/19-audit.jpg', 'User activity log (IP addresses masked)', 'گزارش فعالیت کاربران (نشانی IP پوشانده شده)'),
      shot('/images/ah/02-executive-dashboard.jpg', 'Executive dashboard', 'داشبورد مدیریتی'),
      shot('/images/ah/91-mobile-dashboard.jpg', 'Mobile: dashboard', 'موبایل: داشبورد'),
      shot('/images/ah/92-mobile-orders.jpg', 'Mobile: orders', 'موبایل: سفارش‌ها'),
    ],
  },
  {
    slug: 'appointment-automation', published: true, kind: 'private', home: 4, categories: ['fullstack', 'automation'],
    card: L('Online appointment booking and schedule management, in place of phone calls and paper diaries.', 'رزرو آنلاین نوبت و مدیریت برنامه کاری، به‌جای تماس تلفنی و دفتر کاغذی.'),
    name: L('Appointment Booking Automation (Nobat-yar)', 'اتوماسیون نوبت‌دهی (نوبت‌یار)'),
    status: L('Private project · demo on request', 'پروژه خصوصی · دمو در صورت درخواست'),
    summary: L('A web application for online appointment booking. The source is private; I can show a live demo in an online session.', 'وب‌اپلیکیشن رزرو آنلاین نوبت. کد آن خصوصی است و نسخه نمایشی را در یک جلسه آنلاین نشان می‌دهم.'),
  },
  {
    // Commercial product. Features are limited to what the three screenshots show. Back-end technology,
    // real-time delivery and encryption are not claimed until confirmed from the source.
    slug: 'enterprise-messaging-platform', published: true, kind: 'product', home: 2, categories: ['fullstack', 'automation'],
    card: L('An internal workspace for conversations: private and group chats, company announcements and user management.', 'فضای گفت‌وگوی داخلی سازمان: پیام خصوصی و گروهی، اعلان‌های سازمانی و مدیریت کاربران.'),
    highlights: L(['Private and group conversations with file sharing', 'Company announcements marked by priority', 'Users and groups managed from an admin panel'], ['گفت‌وگوی خصوصی و گروهی با ارسال فایل', 'اعلان‌های سازمانی با درجه اهمیت', 'مدیریت کاربران و گروه‌ها از پنل مدیریت']),
    forWho: L('Organizations and teams that want work conversations kept apart from personal messengers', 'سازمان‌ها و تیم‌هایی که می‌خواهند گفت‌وگوی کاری از پیام‌رسان شخصی جدا باشد'),
    name: L('Enterprise Messaging & Collaboration Platform', 'سامانه پیام‌رسان و ارتباطات سازمانی'),
    status: L('Commercial Software · internal communication', 'نرم‌افزار تجاری · ارتباطات داخلی سازمان'),
    summary: L('Internal communication for organizations: private and group conversations, user management, company announcements and a management dashboard.', 'سامانه یکپارچه ارتباطات داخلی سازمان با گفت‌وگوی خصوصی و گروهی، مدیریت کاربران، اعلانات سازمانی و داشبورد مدیریتی.'),
    overview: L(
      ['Colleagues talk privately or in groups, share files and images, and read company announcements in one Persian, right-to-left web application.',
       'Administrators manage users and groups from a separate panel, and each person sees unread messages, recent conversations and who is online on their dashboard.'],
      ['همکاران به‌صورت خصوصی یا گروهی گفت‌وگو می‌کنند، فایل و تصویر می‌فرستند و اعلانات سازمان را در یک نرم‌افزار تحت وب فارسی و راست‌به‌چپ می‌خوانند.',
       'مدیران، کاربران و گروه‌ها را از پنل مدیریت جداگانه اداره می‌کنند و هر نفر در داشبورد خود پیام‌های خوانده‌نشده، آخرین گفت‌وگوها و همکاران آنلاین را می‌بیند.']),
    problems: L(
      [['Work chat on personal messengers', 'Work conversations are mixed with personal chats and stay outside the organization.'],
       ['Announcements get lost', 'Important notices are forwarded from group to group, and it is unclear who has read them.'],
       ['Departments out of step', 'Units coordinate by phone and scattered chats, so decisions and files are hard to find later.']],
      [['گفت‌وگوی کاری در پیام‌رسان شخصی', 'گفت‌وگوهای کاری با گفت‌وگوهای شخصی قاطی می‌شوند و بیرون از سازمان می‌مانند.'],
       ['اعلان‌هایی که گم می‌شوند', 'اطلاعیه‌های مهم از گروهی به گروه دیگر فرستاده می‌شوند و معلوم نیست چه کسی آن‌ها را خوانده است.'],
       ['ناهماهنگی واحدها', 'واحدها با تلفن و گفت‌وگوهای پراکنده هماهنگ می‌شوند و تصمیم‌ها و فایل‌ها بعداً پیدا نمی‌شوند.']]),
    solution: L(
      ['One workspace for the whole organization: private and group conversations with replies and attachments, announcements marked by priority (normal, important, urgent), and a dashboard that shows what needs attention.'],
      ['یک فضای کاری برای کل سازمان: گفت‌وگوی خصوصی و گروهی با پاسخ به پیام و پیوست، اعلانات سازمانی با درجه اهمیت (عادی، مهم، فوری) و داشبوردی که کارهای نیازمند توجه را نشان می‌دهد.']),
    features: L(
      ['Internal communication dashboard', 'Private conversations', 'Group conversations', 'Online status of users', 'Pin and mute conversations', 'Conversation search', 'Reply to a specific message', 'File and image sharing', 'Company announcements with priority labels', 'User management', 'Group creation', 'Admin panel', 'Unread message counts', 'Persian right-to-left interface'],
      ['داشبورد ارتباطات سازمانی', 'گفت‌وگوی خصوصی', 'گفت‌وگوی گروهی', 'نمایش وضعیت آنلاین کاربران', 'سنجاق و بی‌صدا کردن گفت‌وگوها', 'جستجوی گفت‌وگوها', 'پاسخ به پیام مشخص', 'ارسال فایل و تصویر', 'اعلانات سازمانی با درجه اهمیت', 'مدیریت کاربران', 'ایجاد گروه', 'پنل مدیریت', 'شمارش پیام‌های خوانده‌نشده', 'رابط کاربری فارسی و راست‌به‌چپ']),
    benefits: L(
      [['Internal communication in one place', 'Work conversations, files and announcements stay inside one system.'],
       ['Better coordination between staff', 'Conversations by person or by group, with replies tied to the message they answer.'],
       ['Communication between departments', 'Groups for units and projects keep each topic in its own channel.'],
       ['Internal announcements that are seen', 'Announcements have their own section and priority, separate from chat.'],
       ['Less scattered work chat', 'Search and filters (all, unread, private, group) make past conversations easy to find.'],
       ['Team communication under management', 'Administrators control users and groups from the admin panel.']],
      [['تمرکز ارتباطات داخلی', 'گفت‌وگوهای کاری، فایل‌ها و اعلانات در یک سامانه می‌مانند.'],
       ['هماهنگی بهتر کارکنان', 'گفت‌وگوی فردی یا گروهی، با پاسخ‌هایی که به پیام اصلی متصل‌اند.'],
       ['ارتباط بین واحدها', 'گروه برای هر واحد یا پروژه، تا هر موضوع در جای خودش بماند.'],
       ['اطلاع‌رسانی داخلی مؤثر', 'اعلانات بخش جدا و درجه اهمیت دارند و در میان گفت‌وگوها گم نمی‌شوند.'],
       ['کاهش پراکندگی گفت‌وگوها', 'جستجو و فیلتر (همه، خوانده‌نشده، خصوصی، گروهی) پیدا کردن گفت‌وگوهای قبلی را ساده می‌کند.'],
       ['مدیریت ارتباطات تیم‌ها', 'مدیر سیستم کاربران و گروه‌ها را از پنل مدیریت کنترل می‌کند.']]),
    audience: L(
      ['Factories', 'Manufacturing companies', 'Trading companies', 'Organizations and public bodies', 'Software companies', 'Support teams', 'Small and medium businesses'],
      ['کارخانه‌ها', 'شرکت‌های تولیدی', 'شرکت‌های بازرگانی', 'سازمان‌ها', 'شرکت‌های نرم‌افزاری', 'تیم‌های پشتیبانی', 'کسب‌وکارهای کوچک و متوسط']),
    tech: ['Web application', 'Persian RTL interface'],
    techNote: L('Back-end technology, hosting and security details are shared during a demo.', 'جزئیات فناوری بک‌اند، میزبانی و امنیت در جلسه دمو ارائه می‌شود.'),
    customization: L(
      ['Users, groups and announcement categories are set up for your organization.', 'Branding, additional features and installation are offered as customization services; scope and fees are agreed per project.'],
      ['کاربران، گروه‌ها و دسته‌های اعلانات برای سازمان شما تنظیم می‌شوند.', 'برندینگ، امکانات اضافه و نصب به‌صورت خدمت سفارشی‌سازی ارائه می‌شود؛ محدوده و هزینه برای هر پروژه توافق می‌شود.']),
    licensing: L(
      ['This is commercial software. Its source code is not public and is not distributed.', 'Licence and support options are offered to each customer separately. Nothing on this page is a price quote.'],
      ['این نرم‌افزار تجاری است و کد منبع آن منتشر یا توزیع نمی‌شود.', 'گزینه‌های لایسنس و پشتیبانی برای هر مجموعه جداگانه پیشنهاد می‌شود. مطالب این صفحه پیشنهاد قیمت به حساب نمی‌آید.']),
    demoText: L('In a private online session I show the system with demo data and we go through how it would fit your teams.', 'در یک جلسه آنلاین خصوصی، سامانه را با داده نمایشی نشان می‌دهم و با هم بررسی می‌کنیم که چطور با تیم‌های شما جور می‌شود.'),
    imageNote: L('Real screenshots of the running system with demo users and messages.', 'تصاویر واقعی از سامانه در حال اجرا با کاربران و پیام‌های نمایشی.'),
    images: [
      shot('/images/chat/01-dashboard.webp', 'Dashboard: unread messages, conversations, groups, announcements and colleagues online', 'داشبورد: پیام‌های خوانده‌نشده، گفت‌وگوها، گروه‌ها، اعلانات و همکاران آنلاین'),
      shot('/images/chat/03-active-chat.webp', 'An active conversation with replies, attachments and the conversation list', 'گفت‌وگوی فعال با پاسخ به پیام، پیوست و فهرست گفت‌وگوها'),
      shot('/images/chat/02-conversations.webp', 'Conversation list with search and filters: all, unread, private and group', 'فهرست گفت‌وگوها با جستجو و فیلتر همه، خوانده‌نشده، خصوصی و گروهی'),
    ],
  },
  {
    slug: 'license-plate-recognition', published: true, icon: 'scan', categories: ['ai', 'automation'],
    name: L('License Plate Recognition', 'تشخیص پلاک خودرو'), status: L('Prototype', 'نمونه آزمایشی'),
    summary: L('Desktop prototype that detects a plate and reads it with OCR.', 'نمونه دسکتاپ که پلاک را پیدا می‌کند و با OCR می‌خواند.'),
    problem: L('Typing plate numbers by hand at an entrance is slow and error-prone.', 'ثبت دستی پلاک در ورودی کند و پرخطاست.'),
    solution: L('A detector locates the plate and an OCR engine reads it in a desktop window.', 'مدل محل پلاک را پیدا می‌کند و موتور OCR آن را می‌خواند.'),
    features: L(['Desktop interface', 'Detection history stored locally', 'Trained weights are not included'], ['رابط دسکتاپ', 'ذخیره محلی سابقه تشخیص', 'وزن آموزش‌دیده در مخزن نیست']),
    tech: ['Python', 'YOLOv7', 'EasyOCR', 'PyQt5'],
    architecture: L('Image → YOLOv7 detector → crop → EasyOCR → local record.', 'تصویر ← YOLOv7 ← برش ← EasyOCR ← ثبت محلی.'),
    value: L('A starting point for gate and parking logging; needs training and measurement before real use.', 'نقطه شروع برای ثبت ورود و پارکینگ؛ پیش از استفاده واقعی به آموزش و ارزیابی نیاز دارد.'),
    images: [], github: repo('Automatic-Number-Plate-Recognition-ANPR-Application'),
  },
  {
    slug: 'term-deposit-prediction', published: true, icon: 'chart', categories: ['ai'],
    name: L('Bank Term Deposit Prediction', 'پیش‌بینی سپرده مدت‌دار بانکی'), status: L('Study project', 'پروژه مطالعاتی'),
    summary: L('Classification pipeline built to avoid data leakage.', 'خط لوله دسته‌بندی، ساخته‌شده برای جلوگیری از نشت داده.'),
    problem: L('A bank wants to prioritize which contacts to call.', 'بانک می‌خواهد اولویت تماس با مشتریان را مشخص کند.'),
    solution: L('Preprocessing and model are fitted inside one pipeline on training data only.', 'پیش‌پردازش و مدل در یک Pipeline فقط روی داده آموزش برازش می‌شوند.'),
    features: L(['Target and call-duration columns excluded from inputs', 'Automated tests'], ['حذف ستون هدف و مدت تماس از ورودی', 'آزمون خودکار']),
    tech: ['Python', 'scikit-learn', 'pandas', 'pytest'],
    architecture: L('CSV → ColumnTransformer → SVM → report.', 'CSV ← ColumnTransformer ← SVM ← گزارش.'),
    value: L('Shows careful model evaluation; no performance figure is claimed.', 'نمایش ارزیابی دقیق مدل؛ هیچ عدد عملکردی ادعا نشده است.'),
    images: [], github: repo('Bank-DepositPredictor'),
  },
  {
    slug: 'solar-panel-micro-crack', published: true, icon: 'grid', categories: ['ai'],
    name: L('Solar Panel Micro-Crack Detection', 'تشخیص ریزترک پنل خورشیدی'), status: L('Experimental · not validated', 'آزمایشی · ارزیابی‌نشده'),
    summary: L('Cell-level inspection experiment with a CNN.', 'آزمایش بازرسی سلولی با CNN.'),
    problem: L('Small cracks are hard to find by eye.', 'ترک‌های ریز با چشم سخت دیده می‌شوند.'),
    solution: L('The panel image is split into a grid and each cell is classified.', 'تصویر پنل به خانه‌ها تقسیم و هر خانه دسته‌بندی می‌شود.'),
    features: L(['Grid split', 'CSV of suspected cells'], ['تقسیم شبکه‌ای', 'خروجی CSV خانه‌های مشکوک']),
    tech: ['Python', 'TensorFlow', 'OpenCV'],
    architecture: L('Panel image → 6×22 cells → CNN → CSV.', 'تصویر ← خانه‌های ۶×۲۲ ← CNN ← CSV.'),
    value: L('Exploratory work toward automated inspection.', 'کار اکتشافی برای بازرسی خودکار.'),
    images: [], github: repo('Micro-Crack-Detection'),
  },
  {
    slug: 'clothing-segmentation', published: true, icon: 'eye', categories: ['ai'],
    name: L('Clothing Segmentation', 'بخش‌بندی پوشاک'), status: L('Training script', 'اسکریپت آموزش'),
    summary: L('U-Net with a MobileNetV2 encoder for 9 classes.', 'U-Net با کدگذار MobileNetV2 برای ۹ کلاس.'),
    problem: L('Separating garments in photos by hand is tedious.', 'جداسازی دستی لباس در عکس زمان‌بر است.'),
    solution: L('A segmentation network labels each pixel.', 'شبکه بخش‌بندی هر پیکسل را برچسب می‌زند.'),
    features: L(['9 classes', 'Training pipeline'], ['۹ کلاس', 'خط آموزش']),
    tech: ['Python', 'TensorFlow', 'OpenCV'],
    architecture: L('MobileNetV2 encoder → upsampling decoder.', 'کدگذار MobileNetV2 ← کدگشای افزایشی.'),
    value: L('Possible use in product-photo editing after evaluation.', 'کاربرد احتمالی در ویرایش عکس محصول پس از ارزیابی.'),
    images: [], github: repo('People-Clothing-Segmentation'),
  },
  // CRM: waiting for the product catalog. Fill every field from the catalog only, then publish.
  // See docs-fa/CRM-CATALOG.md for the checklist.
  { slug: 'crm', published: false, categories: ['fullstack'], name: L('CRM', 'CRM') },
];

export const visible = projects.filter((p) => p.published);
export const caseStudies = visible.filter((p) => p.kind !== 'private'); // every entry with its own page
export const products = visible.filter((p) => p.kind === 'product');
export const homeProducts = visible.filter((p) => p.home).sort((a, b) => a.home - b.home); // products section on the home page
export const technical = caseStudies.filter((p) => p.icon); // open-source technical projects
