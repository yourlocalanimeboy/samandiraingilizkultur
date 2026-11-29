import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { FormMessage, SubmitButton, TextInput } from '../components/ui/FormControls';
import { PER_PAGE, questions } from '../data/levelTest';
import { site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { submitForm } from '../lib/submit';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const perPage = Number(PER_PAGE) || 10;
const pageCount = Math.ceil(questions.length / perPage);

// Level test, same flow as the original: contact details -> questions (10 per page) -> done.
// No scoring happens in the browser: the answers are sent with the form (see src/lib/submit.js).
export default function LevelTest() {
  usePageMeta(
    'Seviye Belirleme Testi - Samandıra Dil Kursu',
    'Ücretsiz İngilizce seviye belirleme sınavı. Sonuçlarınız değerlendirildikten sonra size ulaşacağız.',
  );

  const [step, setStep] = useState('info'); // 'info' | 'quiz' | 'done'
  const [info, setInfo] = useState({ name: '', phone: '', email: '' });
  const [answers, setAnswers] = useState({});
  const [page, setPage] = useState(0);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const card = useRef(null);

  const toTop = () => card.current?.scrollIntoView({ block: 'start' });
  const setField = (key) => (e) => setInfo((v) => ({ ...v, [key]: e.target.value }));

  const start = (e) => {
    e.preventDefault();
    if (Object.values(info).some((v) => !v.trim())) {
      return setStatus({ type: 'error', message: 'Lütfen tüm alanları doldurun.' });
    }
    if (!EMAIL_RE.test(info.email.trim())) {
      return setStatus({ type: 'error', message: 'Lütfen geçerli bir e-posta adresi girin.' });
    }
    setStatus({ type: 'idle', message: '' });
    setStep('quiz');
    setTimeout(toTop, 0);
  };

  const visible = questions.slice(page * perPage, page * perPage + perPage);
  const pageAnswered = visible.every((q) => answers[q.id] !== undefined);
  const last = page === pageCount - 1;

  const next = async () => {
    if (!pageAnswered) return setStatus({ type: 'error', message: 'Bu sayfadaki tüm soruları yanıtlayın.' });
    setStatus({ type: 'idle', message: '' });
    if (!last) {
      setPage((p) => p + 1);
      return setTimeout(toTop, 0);
    }
    setStatus({ type: 'loading', message: '' });
    try {
      await submitForm('seviye-belirleme', {
        ...info,
        answers: questions.map((q) => ({ id: q.id, question: q.text, answer: q.options[answers[q.id]] })),
      });
      setStatus({ type: 'idle', message: '' });
      setStep('done');
      setTimeout(toTop, 0);
    } catch {
      setStatus({ type: 'error', message: 'Bir sorun oluştu. Lütfen tekrar deneyin veya bizi arayın.' });
    }
  };

  const back = () => {
    setStatus({ type: 'idle', message: '' });
    setPage((p) => Math.max(0, p - 1));
    setTimeout(toTop, 0);
  };

  return (
    <>
      <PageHero title="Seviye Belirleme Testi" subtitle="İngilizce seviye sınavı" />

      <section className="bg-paper pb-24 pt-16 lg:pt-24">
        <div ref={card} className="container mx-auto max-w-4xl scroll-mt-24 px-6">
          {step === 'info' && (
            <form onSubmit={start} noValidate className="space-y-8 rounded-[32px] bg-royal p-6 sm:p-10 lg:p-12">
              <div className="space-y-3">
                <h2 className="text-2xl font-medium text-white lg:text-4xl">İletişim bilgileriniz</h2>
                <p className="text-white/80 lg:text-lg">
                  Sınava başlamak için bilgilerinizi girin. Sonuçlarınız değerlendirildikten sonra size ulaşacağız.
                </p>
              </div>
              <div className="space-y-2">
                <TextInput
                  type="text"
                  name="name"
                  aria-label="Ad Soyad"
                  placeholder="Ad Soyad"
                  value={info.name}
                  onChange={setField('name')}
                  autoComplete="name"
                />
                <TextInput
                  type="tel"
                  name="phone"
                  aria-label="Telefon"
                  placeholder="Telefon"
                  value={info.phone}
                  onChange={setField('phone')}
                  autoComplete="tel"
                />
                <TextInput
                  type="email"
                  name="email"
                  aria-label="E-posta"
                  placeholder="E-posta"
                  value={info.email}
                  onChange={setField('email')}
                  autoComplete="email"
                />
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <SubmitButton>Başla</SubmitButton>
                <FormMessage status={status} />
              </div>
            </form>
          )}

          {step === 'quiz' && (
            <div className="space-y-10">
              <div className="space-y-4">
                <div className="flex items-baseline justify-between">
                  <h2 className="text-2xl font-medium text-navy lg:text-4xl">Sorular</h2>
                  <span className="font-medium text-navy lg:text-xl" aria-live="polite">
                    {page + 1} / {pageCount}
                  </span>
                </div>
                <div
                  className="h-1 w-full bg-navy/10"
                  role="progressbar"
                  aria-valuemin={1}
                  aria-valuemax={pageCount}
                  aria-valuenow={page + 1}
                  aria-label="Sınav ilerlemesi"
                >
                  <div
                    className="h-full origin-left bg-flag transition-transform duration-500"
                    style={{ transform: `scaleX(${(page + 1) / pageCount})` }}
                  />
                </div>
              </div>

              <ol className="space-y-10" start={page * perPage + 1}>
                {visible.map((q, qi) => (
                  <li key={q.id}>
                    <fieldset className="space-y-4">
                      <legend className="flex gap-3 text-lg font-medium text-navy lg:text-2xl">
                        <span className="text-flag">{page * perPage + qi + 1}.</span>
                        <span>{q.text}</span>
                      </legend>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt, oi) => {
                          const checked = answers[q.id] === oi;
                          return (
                            <label
                              key={oi}
                              className={`flex cursor-pointer items-center gap-3 rounded-full border px-5 py-3 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-royal lg:text-base ${
                                checked
                                  ? 'border-navy bg-navy text-white'
                                  : 'border-navy/20 bg-white text-navy hover:border-navy/60'
                              }`}
                            >
                              <input
                                type="radio"
                                name={`q-${q.id}`}
                                checked={checked}
                                onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                                className="sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`h-4 w-4 flex-shrink-0 rounded-full border ${checked ? 'border-white bg-flag' : 'border-navy/40'}`}
                              />
                              {opt}
                            </label>
                          );
                        })}
                      </div>
                    </fieldset>
                  </li>
                ))}
              </ol>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={back}
                    disabled={page === 0 || status.type === 'loading'}
                    className="rounded-full border border-navy/30 px-8 py-3 font-medium leading-none text-navy transition-colors hover:bg-navy hover:text-white disabled:pointer-events-none disabled:opacity-30 lg:text-xl"
                  >
                    Geri
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    disabled={status.type === 'loading'}
                    className="rounded-full bg-flag px-8 py-3 font-medium leading-none text-white transition-opacity hover:opacity-90 disabled:opacity-50 lg:text-xl"
                  >
                    {status.type === 'loading' ? 'Gönderiliyor…' : last ? 'Bitir' : 'İleri'}
                  </button>
                </div>
                <FormMessage status={status} tone="light" />
              </div>
            </div>
          )}

          {step === 'done' && (
            <div role="status" className="space-y-6 rounded-[32px] bg-royal p-8 text-white sm:p-12 lg:p-16">
              <h2 className="text-3xl font-medium lg:text-5xl">Seviye belirleme sınavı başarıyla tamamlandı.</h2>
              <p className="text-xl text-white/90 lg:text-3xl">Sonuç için sizinle iletişime geçeceğiz!</p>
              <div className="flex flex-col gap-3 pt-4 sm:flex-row">
                <Link
                  to="/"
                  className="rounded-full bg-white px-8 py-3.5 text-center font-medium leading-none text-royal transition-opacity hover:opacity-90 lg:text-xl"
                >
                  Anasayfa
                </Link>
                <a
                  href={site.phoneHref}
                  className="rounded-full border border-white px-8 py-3.5 text-center font-medium leading-none text-white transition-colors hover:bg-white hover:text-royal lg:text-xl"
                >
                  {site.phone}
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
