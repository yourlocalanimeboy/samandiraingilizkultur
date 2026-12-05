// Site-wide information: contact details, menu, footer. Edit here and every page updates.

export const site = {
  name: 'Samandıra İngiliz Kültür',
  longName: 'Özel Samandıra İngiliz Kültür Yabancı Dil Kursu',
  tagline:
    'Yabancı dil eğitiminde kaliteyi ön planda tutarak, öğrencilerimize güvenilir ve etkili bir öğrenme süreci sunuyor, hedeflerine ulaşmalarına profesyonel destek sağlıyoruz.',
  phone: '+90 (501) 625 95 36',
  phoneHref: 'tel:+905016259536',
  email: 'info@samandiraingilizkultur.com',
  address: 'Eyüp Sultan Mah, Osmangazi Cd No: 110 K:1, 34885 Sancaktepe/İstanbul, Türkiye',
  whatsapp: 'https://wa.me/905016259536',
  instagram: 'https://www.instagram.com/samandiraingilizkultur',
  mapEmbed:
    'https://maps.google.com/maps?q=Ey%C3%BCp%20Sultan%20Mah%2C%20Osmangazi%20Cd%20No%3A%20110%20K%3A1%2C%2034885%20Sancaktepe%2F%C4%B0stanbul%2C%20T%C3%BCrkiye&t=m&z=16&output=embed&iwloc=near',
  // Shown in the footer credit line.
  credit: { name: 'CreaFikir', href: null },
  // Level test is the main call-to-action across the site.
  levelTest: { label: 'İngilizce Seviye Belirleme', to: '/seviye-belirleme-testi' },
};

// Full names are shown on the home page list and the exam pages.
export const exams = [
  { slug: 'yds', name: 'YDS', full: 'Yabancı Dil Bilgisi Seviye Tespit Sınavı' },
  { slug: 'bulats', name: 'BULATS', full: 'Business Language Testing Service' },
  { slug: 'fce', name: 'FCE', full: 'First Certificate English' },
  { slug: 'gmat', name: 'GMAT', full: 'Graduate Management Admission Test' },
  { slug: 'proficiency', name: 'Proficiency', full: 'Yeterlilik Sınavı' },
  { slug: 'ielts', name: 'IELTS', full: 'International English Language Testing System' },
  { slug: 'toefl', name: 'TOEFL', full: 'Test of English as a Foreign Language' },
  { slug: 'toeic', name: 'TOEIC', full: 'Test of English for International Communication' },
];

export const courses = [
  { slug: 'yetiskinler-icin-genel-ingilizce-kursu', name: 'Yetişkinler için Genel İngilizce Kursu' },
  { slug: 'cocuklar-icin-genel-ingilizce-yaz-okulu', name: 'Çocuklar İçin Genel İngilizce Yaz Okulu' },
  { slug: 'cocuklar-icin-genel-ingilizce-kis-okulu', name: 'Çocuklar İçin Genel İngilizce Kış Okulu' },
  { slug: 'anaokulu-ingilizce-egitimi', name: 'Anaokulu İngilizce (4-5-6 Yaş)' },
  { slug: 'konusma-ve-is-ingilizcesi', name: 'Konuşma ve İş İngilizcesi' },
];

export const corporate = [
  { to: '/hakkimizda', name: 'Hakkımızda' },
  { to: '/neden-biz', name: 'Neden Biz' },
  { to: '/referanslar', name: 'Referanslar' },
];

// Main menu. Items with `children` become dropdowns (desktop) / accordions (mobile).
export const nav = [
  { label: 'Anasayfa', to: '/' },
  { label: 'Kurumsal', children: corporate.map((c) => ({ label: c.name, to: c.to })) },
  { label: 'Sınav Eğitimleri', children: exams.map((e) => ({ label: e.name, to: `/${e.slug}` })) },
  { label: 'İngilizce Eğitimleri', children: courses.map((c) => ({ label: c.name, to: `/${c.slug}` })) },
  { label: 'İletişim', to: '/iletisim' },
];

export const footerColumns = [
  { title: 'Sınav Eğitimleri', links: exams.map((e) => ({ label: e.name, to: `/${e.slug}` })) },
  { title: 'İngilizce Eğitimleri', links: courses.map((c) => ({ label: c.name, to: `/${c.slug}` })) },
];
