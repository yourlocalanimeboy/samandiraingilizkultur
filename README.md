# Samandıra İngiliz Kültür – Web Sitesi

Özel Samandıra İngiliz Kültür Yabancı Dil Kursu için **React 18 + Vite + Tailwind CSS** ile hazırlanmış web sitesi.
Tasarım şablonu daha önce hazırlanan *The Online School* sitesinin birebir aynısıdır (bölüm düzeni, animasyonlar,
kaydırıcılar, form stili); tek fark renk paletinin **kırmızı – mavi – beyaz** olmasıdır. Tüm yazılar, logolar ve
görseller `www.samandiraingilizkultur.com` dışa aktarımından alınmıştır.

## Çalıştırma (VS Code)

1. [Node.js](https://nodejs.org) 18 veya üstünü kurun.
2. Klasörü VS Code'da açın, terminalde:

```bash
npm install
npm run dev        # http://localhost:5173 adresinde açılır
```

Yayına almak için `npm run build` komutu `dist/` klasörünü üretir (`npm run preview` ile denenebilir).

## Sayfalar

| Adres | İçerik |
| --- | --- |
| `/` | Ana sayfa (banner kaydırıcı, sınav listesi, yorumlar, hakkımızda, iletişim, programlar, referanslar, neden biz) |
| `/hakkimizda`, `/neden-biz`, `/referanslar`, `/iletisim` | Kurumsal sayfalar |
| `/yds`, `/bulats`, `/fce`, `/gmat`, `/proficiency`, `/ielts`, `/toefl`, `/toeic` | Sınav eğitimleri |
| `/yetiskinler-icin-genel-ingilizce-kursu`, `/cocuklar-icin-genel-ingilizce-yaz-okulu`, `/cocuklar-icin-genel-ingilizce-kis-okulu`, `/konusma-ve-is-ingilizcesi` | İngilizce eğitimleri |
| `/seviye-belirleme-testi` | 30 soruluk seviye belirleme sınavı (puanlama + isteğe bağlı WhatsApp) |

## İçeriği değiştirme

Tüm yazılar `src/data/` içindedir; dosyayı değiştirmeniz yeterlidir.

| Dosya | Ne içerir? |
| --- | --- |
| `site.js` | Telefon, e-posta, adres, WhatsApp, Instagram, harita, **menü**, **footer kredisi (CreaFikir)** |
| `home.js` | Ana sayfa metinleri, banner listesi, program kartları |
| `pages.js` | 12 sınav / eğitim sayfasının metni (başlık, giriş, maddeler, tablolar) |
| `about.js`, `whyUs.js` | Hakkımızda ve Neden Biz metinleri |
| `reviews.js` | Öğrenci yorumları |
| `references.js` | Referans logoları (dosyalar `public/images/refs/` içinde) |
| `levelTest.js` | Seviye testi soruları |

* **Renkler:** `tailwind.config.js` → `navy` (lacivert), `royal` (mavi), `flag` (logo kırmızısı), `paper` (açık zemin).
* **Görseller:** `public/images/`. Program fotoğrafları kırmızı/mavi paletine uyması için iki tonlu (duotone) yapılmıştır.
* **Footer kredisi:** `src/data/site.js` içindeki `credit` alanı. `href` alanına adres yazarsanız "CreaFikir" bağlantı olur.
* **Yazı tipi:** DM Sans (kendi dosyalarımızla yüklenir, Google'a istek atmaz). Türkçe karakterler desteklenir.

## Formlar (önemli)

İletişim formu ve seviye testi için **sunucu bağlantısı yoktur**. Varsayılan olarak veri yalnızca tarayıcı
konsoluna yazılır (demo). Gerçek kullanım için bir form servisi veya kendi API'nizi bağlayın:

1. `.env.example` dosyasını `.env` olarak kopyalayın.
2. `VITE_FORM_ENDPOINT=https://...` satırına adresi yazın (Formspree, Getform vb. veya kendi API'niz).
3. Formlar bu adrese JSON olarak POST eder (`form`: `iletisim` veya `seviye-belirleme`).

Seviye testi tarayıcıda **puanlanmaz**; cevaplar form ile birlikte gönderilir, değerlendirme kurum tarafından yapılır
(özgün sitedeki "sonuçlarınız değerlendirildikten sonra size ulaşacağız" akışıyla aynı).

## Yayınlama

Site tek sayfalı bir uygulamadır (BrowserRouter). `dist/` klasörünü yüklerken tüm adreslerin `index.html`'e
yönlenmesi gerekir; bunun için hazır dosyalar `public/` içindedir:

* Netlify / Cloudflare Pages: `_redirects`
* Apache / cPanel: `.htaccess`
* Nginx: `location / { try_files $uri /index.html; }`

## Notlar

* Kaynak sitedeki bariz yazım hataları düzeltildi (örn. "memmnuniyetini", "kimler katılmadır?", "Grammer").
* TOEFL'ın açılımı kaynakta yanlış yazılmıştı ("Scholastic Apitude Test" – bu SAT'tır); **Test of English as a Foreign Language** olarak düzeltildi.
* TOEIC ve GMAT sayfalarına kaynakta yanlışlıkla yapıştırılmış FCE metinleri çıkarıldı.
* "Anasyafa" yazım hatası "Anasayfa" olarak düzeltildi.
* Telefon ve WhatsApp numarası `src/data/site.js` içindedir (`+90 501 625 95 36` / `905016259536`).

## Lisans / atıf

* WhatsApp ve Instagram simgeleri Font Awesome Free 6.6 (CC BY 4.0) – https://fontawesome.com
* Yazı tipi: DM Sans (SIL Open Font License) – `@fontsource/dm-sans`
