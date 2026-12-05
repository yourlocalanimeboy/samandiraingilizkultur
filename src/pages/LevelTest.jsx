import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { WhatsApp } from '../components/Icons';
import PageHero from '../components/PageHero';
import { FormMessage, SubmitButton, TextInput } from '../components/ui/FormControls';
import { DURATION_MIN, PER_PAGE, levelFor, questions } from '../data/levelTest';
import { site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';
import { submitForm } from '../lib/submit';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const perPage = PER_PAGE;
const pageCount = Math.ceil(questions.length / perPage);

// Seviye testi: iletişim bilgileri -> sorular (sayfa başına 10) -> sonuç.
// Puanlama tarayıcıda yapılır; cevaplar ayrıca forma eklenir (bkz. src/lib/submit.js).
// Sonucu WhatsApp'a göndermek ziyaretçinin isteğine bağlıdır (wa.me bağlantısı, otomatik gönderim yok).
export default function LevelTest() {
  usePageMeta(
    'Seviye Belirleme Testi - Samandıra Dil Kursu',
    'Ücretsiz İngilizce seviye belirleme sınavı. 30 soru, sonucunuz test bitince ekranda görünür.',
  );

  const [step, setStep] = useState('info'); // 'info' | 'quiz' | 'done'
  const [info, setInfo] = useState({ name: '', phone: '', email: '' });
  const [answers, setAnswers] = useState({});
  const [page, setPage] = useState(0);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [result, setResult] = useState(null);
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
    const score = questions.filter((q) => answers[q.id] === q.answer).length;
    const level = levelFor(score);
    setStatus({ type: 'loading', message: '' });
    try {
      await submitForm('seviye-belirleme', {
        ...info,
        score,
        total: questions.length,
        level: `${level.code} - ${level.name}`,
        answers: questions.map((q) => ({
          id: q.id,
          question: q.text,
          answer: q.options[answers[q.id]],
          correct: answers[q.id] === q.answer,
        })),
      });
      setResult({ score, level });
      setStatus({ type: 'idle', message: '' });
      setStep('done');
      setTimeout(toTop, 0);
    } catch {
      setStatus({ type: 'error', message: 'Bir sorun oluştu. Lütfen tekrar deneyin veya bizi arayın.' });
    }
  };

  const waLink = result
    ? `${site.whatsapp}?text=${encodeURIComponent(
        `Merhaba, ${info.name} ben. Samandıra İngiliz Kültür seviye belirleme testini çözdüm. Puanım: ${result.score}/${questions.length}, tahmini seviyem: ${result.level.code} (${result.level.name}). Telefon: ${info.phone}. Bilgi almak istiyorum.`,
      )}`
    : site.whatsapp;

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
                  Sınava başlamak için bilgilerinizi girin. Test {questions.length} sorudur ve her soruda tek doğru
                  cevap vardır. Önerilen süre {DURATION_MIN} dakikadır; sözlük veya çeviri aracı kullanmayın.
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
                              <span className={`font-medium ${checked ? 'text-white' : 'text-flag'}`}>
                                {'ABCDE'[oi]})
                              </span>
                              <span>{opt}</span>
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

          {step === 'done' && result && (
            <div role="status" className="space-y-6 rounded-[32px] bg-royal p-8 text-white sm:p-12 lg:p-16">
              <h2 className="text-3xl font-medium lg:text-5xl">Seviye belirleme testi tamamlandı.</h2>
              <div className="flex flex-col gap-4 rounded-3xl bg-white/10 p-6 sm:flex-row sm:items-center sm:gap-8">
                <div className="text-5xl font-bold lg:text-7xl">
                  {result.score}
                  <span className="text-2xl font-medium text-white/70 lg:text-4xl"> / {questions.length}</span>
                </div>
                <div>
                  <p className="text-sm text-white/70 lg:text-base">Tahmini seviyeniz</p>
                  <p className="text-2xl font-medium lg:text-3xl">
                    {result.level.code} · {result.level.name}
                  </p>
                  <p className="text-white/80">{result.level.tr}</p>
                </div>
              </div>
              <p className="text-sm text-white/70 lg:text-base">
                Bu sonuç yalnızca dil bilgisi ve kelime bilgisini ölçen kısa bir testin tahmini değeridir; kesin
                seviyeniz konuşma, dinleme ve yazma değerlendirmesiyle netleşir.
              </p>
              <div className="space-y-3 border-t border-white/20 pt-6">
                <p className="text-lg lg:text-2xl">
                  İsterseniz sonucunuzu WhatsApp üzerinden bizimle paylaşabilirsiniz.
                </p>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-[#25D366] px-8 py-3.5 font-medium leading-none text-white transition-opacity hover:opacity-90 lg:text-xl"
                >
                  <WhatsApp className="h-6 w-6 fill-current" />
                  WhatsApp ile sonucumu gönder
                </a>
              </div>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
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
