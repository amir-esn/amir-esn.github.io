// DEMO DATA. The company, customers, products, prices and orders are fictional and generated from a
// fixed seed, so every visitor sees the same numbers. Amounts are whole toman.

export const REPORT_MONTH = 12; // Figures are "as of" the end of month 12 of the fictional year.

export const CATEGORIES = [
  { id: 'computers', en: 'Computers', fa: 'کامپیوتر و لپ‌تاپ', costRatio: 0.86 },
  { id: 'networking', en: 'Networking', fa: 'تجهیزات شبکه', costRatio: 0.8 },
  { id: 'printing', en: 'Printers & supplies', fa: 'چاپگر و مصرفی', costRatio: 0.78 },
  { id: 'office', en: 'Office supplies', fa: 'لوازم اداری', costRatio: 0.72 },
  { id: 'storage', en: 'Storage', fa: 'ذخیره‌سازی', costRatio: 0.84 },
];
export const PROVINCES = [
  { id: 'tehran', en: 'Tehran', fa: 'تهران' }, { id: 'isfahan', en: 'Isfahan', fa: 'اصفهان' },
  { id: 'fars', en: 'Fars', fa: 'فارس' }, { id: 'khorasan', en: 'Khorasan Razavi', fa: 'خراسان رضوی' },
  { id: 'azarbaijan', en: 'East Azerbaijan', fa: 'آذربایجان شرقی' },
];
export const CHANNELS = [{ id: 'store', en: 'In store', fa: 'حضوری' }, { id: 'online', en: 'Online', fa: 'اینترنتی' }];
export const CUSTOMER_TYPES = [{ id: 'wholesale', en: 'Wholesale', fa: 'عمده' }, { id: 'corporate', en: 'Corporate', fa: 'سازمانی' }, { id: 'retail', en: 'Retail', fa: 'خرده' }];

// [id, category, English name, Persian name, current list price, opening stock, reorder point, max qty per line]
const PRODUCT_ROWS = [
  ['P-101', 'computers', 'Laptop 14", Core i5, 16 GB, 512 GB SSD', 'لپ‌تاپ ۱۴ اینچ Core i5، رم ۱۶، SSD ۵۱۲', 48_500_000, 14, 5, 3],
  ['P-102', 'computers', 'Laptop 15.6", Core i7, 16 GB, 1 TB SSD', 'لپ‌تاپ ۱۵٫۶ اینچ Core i7، رم ۱۶، SSD یک ترا', 62_900_000, 8, 4, 2],
  ['P-103', 'computers', 'Mini PC, Core i3, 8 GB', 'مینی‌کامپیوتر Core i3، رم ۸', 21_800_000, 12, 4, 4],
  ['P-104', 'computers', 'Monitor 24", IPS, Full HD', 'مانیتور ۲۴ اینچ IPS، فول‌اچ‌دی', 9_450_000, 25, 8, 5],
  ['P-105', 'computers', 'Wireless keyboard and mouse set', 'کیبورد و ماوس بی‌سیم', 1_250_000, 60, 20, 10],
  ['P-201', 'networking', 'Wi-Fi router, AC1200', 'روتر وای‌فای AC1200', 2_850_000, 40, 12, 6],
  ['P-202', 'networking', 'Gigabit switch, 16 ports', 'سوئیچ گیگابیت ۱۶ پورت', 6_400_000, 18, 6, 4],
  ['P-203', 'networking', 'Cat6 cable, 305 m box', 'کابل شبکه Cat6، جعبه ۳۰۵ متری', 7_900_000, 22, 8, 5],
  ['P-204', 'networking', 'Ceiling access point', 'اکسس‌پوینت سقفی', 4_700_000, 20, 6, 6],
  ['P-205', 'networking', 'Wall-mount rack, 9U', 'رک دیواری ۹ یونیت', 5_600_000, 10, 3, 2],
  ['P-301', 'printing', 'Mono laser printer, A4', 'پرینتر لیزری تک‌رنگ A4', 14_200_000, 15, 5, 3],
  ['P-302', 'printing', 'Multifunction laser printer, A4', 'پرینتر لیزری چندکاره A4', 23_600_000, 9, 3, 2],
  ['P-303', 'printing', 'Toner cartridge, 1,600 pages', 'کارتریج تونر ۱۶۰۰ صفحه‌ای', 1_980_000, 90, 30, 15],
  ['P-304', 'printing', 'Thermal label printer', 'لیبل‌پرینتر حرارتی', 8_900_000, 10, 3, 2],
  ['P-305', 'printing', 'Ink bottle set, 4 colors', 'جوهر چهاررنگ', 1_150_000, 70, 20, 12],
  ['P-401', 'office', 'A4 copy paper, 80 g, box of 5 reams', 'کاغذ A4 ۸۰ گرمی، کارتن ۵ بسته', 2_350_000, 120, 40, 20],
  ['P-402', 'office', 'Ergonomic office chair', 'صندلی اداری ارگونومیک', 11_800_000, 16, 5, 4],
  ['P-403', 'office', 'Cross-cut document shredder', 'کاغذخردکن', 6_900_000, 10, 3, 2],
  ['P-404', 'office', 'Ring binders, pack of 10', 'کلاسور حلقه‌ای، بسته ۱۰ عددی', 640_000, 150, 40, 25],
  ['P-405', 'office', 'Desk organizer set', 'ست نظم‌دهنده رومیزی', 480_000, 80, 25, 15],
  ['P-501', 'storage', 'External SSD, 1 TB', 'SSD اکسترنال یک ترابایت', 6_250_000, 30, 10, 5],
  ['P-502', 'storage', 'USB flash drive, 64 GB', 'فلش USB ۶۴ گیگ', 390_000, 200, 60, 30],
  ['P-503', 'storage', 'NAS, 2 bays', 'ذخیره‌ساز شبکه دو درایو', 18_700_000, 6, 2, 2],
  ['P-504', 'storage', 'Internal SSD, 512 GB', 'SSD اینترنال ۵۱۲ گیگ', 3_450_000, 45, 15, 8],
];

// [id, English name, Persian name, type, province]. Invented names for demonstration only.
const CUSTOMER_ROWS = [
  ['C-01', 'Arvin Office Solutions', 'راهکارهای اداری آروین', 'corporate', 'tehran'],
  ['C-02', 'Kavir Computer Bazaar', 'بازار کامپیوتر کویر', 'wholesale', 'isfahan'],
  ['C-03', 'Sepehr Print House', 'چاپخانه سپهر', 'corporate', 'fars'],
  ['C-04', 'Nikan Network Services', 'خدمات شبکه نیکان', 'wholesale', 'tehran'],
  ['C-05', 'Raha Stationery', 'نوشت‌افزار رها', 'retail', 'khorasan'],
  ['C-06', 'Tarnam Digital', 'دیجیتال ترنم', 'retail', 'isfahan'],
  ['C-07', 'Baran Engineering Group', 'گروه مهندسی باران', 'corporate', 'azarbaijan'],
  ['C-08', 'Ofogh IT Supply', 'تأمین فناوری افق', 'wholesale', 'fars'],
  ['C-09', 'Mehrgan School Supplies', 'لوازم آموزشی مهرگان', 'retail', 'tehran'],
  ['C-10', 'Pooya Logistics', 'لجستیک پویا', 'corporate', 'isfahan'],
  ['C-11', 'Setareh Computer Shop', 'فروشگاه کامپیوتر ستاره', 'retail', 'khorasan'],
  ['C-12', 'Alborz Office Distribution', 'پخش اداری البرز', 'wholesale', 'tehran'],
  ['C-13', 'Narvan Clinic Group', 'گروه درمانگاهی نارون', 'corporate', 'fars'],
  ['C-14', 'Shahab Electronics', 'الکترونیک شهاب', 'retail', 'azarbaijan'],
  ['C-15', 'Rayan Data Center', 'مرکز داده رایان', 'corporate', 'tehran'],
  ['C-16', 'Kooshan Trading', 'بازرگانی کوشان', 'wholesale', 'khorasan'],
  ['C-17', 'Parto Design Studio', 'استودیو طراحی پرتو', 'retail', 'isfahan'],
  ['C-18', 'Hirad Accounting Firm', 'مؤسسه حسابداری هیراد', 'corporate', 'tehran'],
];

export function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round10k = (n) => Math.round(n / 10_000) * 10_000;
// Prices rose during the year: month 1 is 15% below the current list price.
export const priceInMonth = (listPrice, month) => round10k(listPrice * (0.85 + (0.15 * (month - 1)) / 11));

export function generate(seed = 1404) {
  const r = seeded(seed);
  const int = (a, b) => a + Math.floor(r() * (b - a + 1));
  const products = PRODUCT_ROWS.map(([id, category, en, fa, price, opening, reorder]) => ({
    id, category, name: { en, fa }, price, opening, reorder,
    cost: round10k(price * CATEGORIES.find((c) => c.id === category).costRatio),
  }));
  const maxQty = Object.fromEntries(PRODUCT_ROWS.map((row) => [row[0], row[7]]));
  const customers = CUSTOMER_ROWS.map(([id, en, fa, type, province]) => ({ id, name: { en, fa }, type, province }));

  const available = Object.fromEntries(products.map((p) => [p.id, p.opening]));
  const receipts = [];
  const orders = [];
  const ORDER_COUNT = 300;
  for (let i = 0; i < ORDER_COUNT; i++) {
    const month = 1 + Math.floor((i * 12) / ORDER_COUNT);
    const customer = customers[int(0, customers.length - 1)];
    const cancelled = r() < 0.04;
    const lines = [];
    const used = new Set();
    for (let k = int(1, 4); k > 0; k--) {
      const p = products[int(0, products.length - 1)];
      if (used.has(p.id)) continue;
      used.add(p.id);
      let qty = int(1, maxQty[p.id] * (customer.type === 'wholesale' ? 2 : 1));
      // Purchasing restocks when stock would fall below the reorder point. For some of the
      // products it stops after month 10, so the year ends with a mix of sufficient, low and out-of-stock items.
      const restocks = month <= 10 || ['1', '2', '4'].some((d) => p.id.endsWith(d));
      if (!cancelled && available[p.id] - qty < p.reorder && restocks) {
        const quantity = p.reorder * 3 + qty;
        receipts.push({ productId: p.id, month, quantity });
        available[p.id] += quantity;
      }
      if (!cancelled) qty = Math.min(qty, available[p.id]);
      if (qty <= 0) continue;
      if (!cancelled) available[p.id] -= qty;
      const factor = priceInMonth(p.price, month) / p.price;
      lines.push({ productId: p.id, category: p.category, qty, unitPrice: priceInMonth(p.price, month), unitCost: round10k(p.cost * factor) });
    }
    if (!lines.length) continue;
    const total = lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
    const roll = r();
    const [full, partial] = month <= 8 ? [0.85, 0.97] : month <= 11 ? [0.7, 0.9] : [0.45, 0.7];
    const paid = cancelled ? 0 : roll < full ? total : roll < partial ? round10k(total * (0.3 + r() * 0.5)) : 0;
    orders.push({
      id: `SO-${String(1001 + i)}`, month, customerId: customer.id, customerType: customer.type, province: customer.province,
      channel: r() < (customer.type === 'retail' ? 0.45 : 0.2) ? 'online' : 'store',
      status: cancelled ? 'cancelled' : 'delivered', dueMonth: month + 1, lines, total, paid,
    });
  }
  return { products, customers, orders, receipts };
}
