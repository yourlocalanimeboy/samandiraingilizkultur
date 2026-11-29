// Form inputs shared by the contact form and the level test.
// `tone="dark"` = for navy / blue backgrounds, `tone="light"` = for white / pale backgrounds.

const FIELD = {
  dark: 'border-white/15 bg-navy/30 text-white placeholder:text-white/50 focus:border-white',
  light: 'border-navy/15 bg-white text-navy placeholder:text-navy/50 focus:border-royal',
};

export function TextInput({ tone = 'dark', className = '', ...props }) {
  return (
    <div className="relative flex w-full items-stretch">
      <input
        {...props}
        className={`w-full rounded-full border px-6 py-4 text-sm outline-none focus-visible:outline-none lg:text-base ${FIELD[tone]} ${className}`}
      />
    </div>
  );
}

export function TextArea({ tone = 'dark', className = '', ...props }) {
  return (
    <div className="relative flex w-full items-stretch">
      <textarea
        {...props}
        className={`min-h-[160px] w-full resize-y rounded-[28px] border px-6 py-4 text-sm outline-none focus-visible:outline-none lg:text-base ${FIELD[tone]} ${className}`}
      />
    </div>
  );
}

const SUBMIT = {
  dark: 'bg-white text-navy',
  light: 'bg-flag text-white',
};

export function SubmitButton({ children, loading, tone = 'dark', className = '' }) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={`relative inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3 font-medium leading-none transition-opacity hover:opacity-90 disabled:opacity-50 lg:text-xl ${SUBMIT[tone]} ${className}`}
    >
      {loading ? 'Gönderiliyor…' : children}
    </button>
  );
}

export function FormMessage({ status, tone = 'dark' }) {
  if (status.type !== 'error' && status.type !== 'success') return <div />;
  const error = status.type === 'error';
  const colour = error ? (tone === 'dark' ? 'text-blush' : 'text-flag') : tone === 'dark' ? 'text-white' : 'text-navy';
  return (
    <p role={error ? 'alert' : 'status'} className={`text-sm font-medium lg:text-base ${colour}`}>
      {status.message}
    </p>
  );
}
