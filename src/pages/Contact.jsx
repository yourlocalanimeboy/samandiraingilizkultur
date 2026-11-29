import { useState } from 'react';
import { Instagram, WhatsApp } from '../components/Icons';
import PageHero from '../components/PageHero';
import { FormMessage, SubmitButton, TextArea, TextInput } from '../components/ui/FormControls';
import SplitText from '../components/ui/SplitText';
import { site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { submitForm } from '../lib/submit';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY = { name: '', email: '', phone: '', subject: '', message: '' };

export default function Contact() {
  usePageMeta(
    'İletişim - Samandıra Dil Kursu',
    'Sizden haber almak için her zaman buradayız! Adres, e-posta ve telefon bilgilerimiz.',
  );
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const set = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (Object.values(values).some((v) => !v.trim())) {
      return setStatus({ type: 'error', message: 'Lütfen tüm alanları doldurun.' });
    }
    if (!EMAIL_RE.test(values.email.trim())) {
      return setStatus({ type: 'error', message: 'Lütfen geçerli bir e-posta adresi girin.' });
    }
    setStatus({ type: 'loading', message: '' });
    try {
      await submitForm('iletisim', values);
      setStatus({ type: 'success', message: 'Mesajınız gönderildi. Teşekkür ederiz!' });
      setValues(EMPTY);
    } catch {
      setStatus({ type: 'error', message: 'Bir sorun oluştu. Lütfen tekrar deneyin veya bizi arayın.' });
    }
  };

  const info = [
    { label: 'Adres', value: site.address },
    { label: 'E-Posta', value: site.email, href: `mailto:${site.email}` },
    { label: 'Telefon', value: site.phone, href: site.phoneHref },
  ];

  return (
    <>
      <PageHero title="İletişim" />

      <section className="bg-paper pb-16 pt-16 lg:pt-24">
        <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <SplitText
              text="Sizden haber almak için her zaman buradayız!"
              className="text-3xl font-medium text-navy lg:text-5xl"
            />
            <dl className="divide-y divide-navy/10 border-y border-navy/10">
              {info.map((row) => (
                <div key={row.label} className="space-y-1 py-5">
                  <dt className="text-sm text-navy/60 lg:text-base">{row.label}</dt>
                  <dd className="text-lg font-medium text-navy lg:text-xl">
                    {row.href ? (
                      <a href={row.href} className="break-all underline-offset-4 hover:underline">
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="flex items-center gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <Instagram className="h-4 w-4 fill-current" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/20 text-navy transition-colors hover:bg-navy hover:text-white"
              >
                <WhatsApp className="h-4 w-4 fill-current" />
                <span className="sr-only">WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={submit} noValidate className="space-y-6 rounded-[32px] bg-royal p-6 sm:p-10 lg:p-12">
              <div className="space-y-3">
                <h2 className="text-2xl font-medium text-white lg:text-4xl">Bizimle İletişime Geçin</h2>
                <p className="text-white/80 lg:text-lg">
                  Sorularınız ve kayıt işlemleri için bize dilediğiniz zaman ulaşabilirsiniz.
                </p>
              </div>

              <div className="space-y-2">
                <div className="-sm:flex-col flex gap-2">
                  <TextInput
                    type="text"
                    name="your-name"
                    aria-label="Ad Soyad"
                    placeholder="Ad Soyad*"
                    value={values.name}
                    onChange={set('name')}
                    autoComplete="name"
                    required
                  />
                  <TextInput
                    type="tel"
                    name="your-tel"
                    aria-label="Telefon Numarası"
                    placeholder="Telefon Numarası*"
                    value={values.phone}
                    onChange={set('phone')}
                    autoComplete="tel"
                    required
                  />
                </div>
                <TextInput
                  type="email"
                  name="your-email"
                  aria-label="E-posta Adresi"
                  placeholder="E-posta Adresi*"
                  value={values.email}
                  onChange={set('email')}
                  autoComplete="email"
                  required
                />
                <TextInput
                  type="text"
                  name="your-subject"
                  aria-label="Konu"
                  placeholder="Konu*"
                  value={values.subject}
                  onChange={set('subject')}
                  required
                />
                <TextArea
                  name="your-message"
                  aria-label="Mesajınız"
                  placeholder="Mesajınız*"
                  value={values.message}
                  onChange={set('message')}
                  required
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <SubmitButton loading={status.type === 'loading'}>Mesaj Gönder</SubmitButton>
                <FormMessage status={status} />
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-paper pb-24 pt-8">
        <div className="container mx-auto px-6">
          <div className="overflow-hidden rounded-[32px] ring-1 ring-navy/10">
            <iframe
              title={`${site.name} harita konumu`}
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 lg:h-[460px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
