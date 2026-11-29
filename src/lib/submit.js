// Sends a form somewhere.
//
// Set VITE_FORM_ENDPOINT in ".env" (see ".env.example") to POST the data as JSON to your own
// API or a form service. Without it the data is only logged to the console (demo mode), so
// nothing leaves the browser until you connect a real endpoint.

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function submitForm(kind, data) {
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;

  if (!endpoint) {
    console.info(`[demo] "${kind}" form (set VITE_FORM_ENDPOINT to send it)`, data);
    await wait(500);
    return { ok: true, demo: true };
  }

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ form: kind, ...data }),
  });
  if (!res.ok) throw new Error(`Form request failed (${res.status})`);
  return { ok: true };
}
