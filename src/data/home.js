// Home page content (texts from the original site's home page).

export const hero = {
  eyebrow: 'Samandıra İngiliz Kültür',
  lines: ['Hedefinize Uygun', 'İngilizce Eğitimi'],
  paragraph:
    'Genel İngilizce’den sınav hazırlık programlarına, çocuk gruplarından profesyonel iş İngilizcesine kadar her seviyeye uygun eğitimler sunuyoruz. Uzman eğitmen kadromuz ve konuşma odaklı sistemimizle, İngilizceyi sadece öğrenmez, aktif şekilde kullanırsınız.',
  bubble: 'Seviye Belirleme Testi',
};

// The original home page is a slider of six banners (text is part of the picture).
// `pos` = which part stays visible when the banner is cropped on a phone (chosen so the text in each
// picture is not cut off).
export const banners = [
  {
    src: '/images/banner-on-kayit.webp',
    alt: 'Ön Kayıt Formu Dolduran Herkese %10 İndirim',
    to: '/iletisim',
    pos: '5% 50%',
  },
  {
    src: '/images/banner-seviye-tespit.webp',
    alt: 'Online Seviye Tespiti Çöz, %10 İndirim Kap. Ücretsiz Online Seviye Tespit Sınavımıza Katılan Herkese %10 İndirim',
    to: '/seviye-belirleme-testi',
    pos: '10% 50%',
  },
  {
    src: '/images/banner-ielts.webp',
    alt: 'IELTS için doğru adres! Opening doors, creating opportunities',
    to: '/ielts',
    pos: '5% 50%',
  },
  {
    src: '/images/banner-tesol.webp',
    alt: 'TESOL: En az ön lisans mezunu olup bitirdiğinizde 103 ülkede İngilizce öğretmeni olarak çalışmayı sağlayacak belgedir.',
    to: null,
    pos: '40% 50%',
  },
  {
    src: '/images/banner-neden-biz.webp',
    alt: 'Neden bizi tercih etmelisiniz?',
    to: '/neden-biz',
    pos: '0% 50%',
  },
  {
    src: '/images/banner-ataturk.webp',
    alt: '“Eğitim, kültür ve bilgi aydınlığa açılan en geniş penceredir.” Mustafa Kemal Atatürk',
    to: null,
    pos: '60% 50%',
  },
];

// The big heading of this block is the school's own tagline (site.tagline).
export const intro = {
  label: 'Samandıra İngiliz Kültür',
  paragraph:
    'Küçük sınıflar, kişiye özel takip ve modern eğitim yöntemleriyle kısa sürede kalıcı gelişim sağlarken; IELTS, TOEFL, YDS ve Proficiency gibi sınavlara da en doğru stratejilerle hazırlanırsınız.',
  items: [
    {
      title: 'Programlarımız',
      text: 'Çocuk, genç ve yetişkin gruplarına özel, seviyeye uygun İngilizce eğitim seçenekleri.',
    },
    {
      title: 'Sınav Hazırlık',
      text: 'IELTS, TOEFL, YDS ve daha fazlası için hedef odaklı hazırlık programları.',
    },
  ],
};

export const examsSection = {
  heading: 'Sınav Eğitimleri',
  badge: 'T.C. Milli Eğitim Bakanlığı Onaylı',
  cta: 'İncele',
};

// "Programlarımız" cards. `to` is only set where the site has a matching page.
export const programs = {
  heading: 'Programlarımız',
  cards: [
    { title: 'Aktiviteler', img: '/images/program-aktiviteler.webp', to: null },
    {
      title: 'Çocuklar İçin Yaz Okulu',
      img: '/images/program-yaz-okulu.webp',
      to: '/cocuklar-icin-genel-ingilizce-yaz-okulu',
    },
    {
      title: 'Genel İngilizce Eğitimi',
      img: '/images/program-genel-ingilizce.webp',
      to: '/yetiskinler-icin-genel-ingilizce-kursu',
    },
    { title: 'YDS Eğitimi', img: '/images/program-yds.webp', to: '/yds' },
    { title: 'Aile Birleşimi Sınavı Almanca', img: '/images/program-almanca.webp', to: null },
    { title: 'TESOL Sertifika Programı', img: '/images/program-tesol.webp', to: null },
  ],
};

export const reviewsSection = { heading: 'Mutlu Öğrenci Yorumları' };
export const referencesSection = { heading: 'Kurumsal Referanslarımız' };

// Pictures that flip through behind the "Neden Biz" reasons on the home page.
export const whyImages = [
  '/images/hakkimizda-1.webp',
  '/images/hakkimizda-2.webp',
  '/images/program-genel-ingilizce.webp',
  '/images/program-aktiviteler.webp',
];
