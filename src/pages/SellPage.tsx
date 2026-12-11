import {useState} from 'react';

const initialForm = {name: '', email: '', phone: '', address: '', propertyType: 'house', intent: 'sell', estimatedPrice: '', message: ''};

export function SellPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = (key: keyof typeof initialForm, value: string) => setForm((current) => ({...current, [key]: value}));
  const submit = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) nextErrors.email = 'Valid email is required.';
    if (!form.phone.trim()) nextErrors.phone = 'Phone is required.';
    if (!form.address.trim()) nextErrors.address = 'Property address is required.';
    if (!form.estimatedPrice.trim() || Number(form.estimatedPrice) <= 0) nextErrors.estimatedPrice = 'Estimated price must be greater than zero.';
    setErrors(nextErrors);
    if (!Object.keys(nextErrors).length) setSubmitted(true);
  };

  return (
    <main className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <section className="grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <p className="eyebrow text-[#9a7a35]">List property</p>
          <h1 className="mt-4 font-serif-display text-6xl leading-none tracking-[-0.04em] md:text-8xl">Introduce your property with restraint and reach.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-stone-600">This Phase 1 intake validates locally and shows a confirmation state. It does not claim to send data to a real backend.</p>
        </div>
        {submitted ? <div className="border border-stone-300 bg-white p-10"><p className="eyebrow text-[#9a7a35]">Received locally</p><h2 className="mt-4 font-serif-display text-5xl">Thank you, {form.name}.</h2><p className="mt-5 text-lg leading-8 text-stone-600">Your listing details are ready for a future API connection. For now, no information has been transmitted.</p><button onClick={() => { setSubmitted(false); setForm(initialForm); }} className="mt-8 bg-[#171512] px-6 py-4 text-white">Start another intake</button></div> : <form className="grid gap-5 border border-stone-300 bg-white p-6" onSubmit={(event) => { event.preventDefault(); submit(); }} noValidate>
          <Field label="Name" value={form.name} error={errors.name} onChange={(value) => update('name', value)} />
          <Field label="Email" type="email" value={form.email} error={errors.email} onChange={(value) => update('email', value)} />
          <Field label="Phone" value={form.phone} error={errors.phone} onChange={(value) => update('phone', value)} />
          <Field label="Property address" value={form.address} error={errors.address} onChange={(value) => update('address', value)} />
          <div className="grid gap-5 md:grid-cols-2"><label className="grid gap-2 text-sm font-medium">Property type<select value={form.propertyType} onChange={(event) => update('propertyType', event.target.value)} className="border border-stone-300 px-4 py-3"><option>house</option><option>apartment</option><option>villa</option><option>estate</option><option>land</option></select></label><label className="grid gap-2 text-sm font-medium">Listing intent<select value={form.intent} onChange={(event) => update('intent', event.target.value)} className="border border-stone-300 px-4 py-3"><option>sell</option><option>rent</option></select></label></div>
          <Field label="Estimated price" type="number" value={form.estimatedPrice} error={errors.estimatedPrice} onChange={(value) => update('estimatedPrice', value)} />
          <label className="grid gap-2 text-sm font-medium">Message / notes<textarea value={form.message} onChange={(event) => update('message', event.target.value)} className="min-h-32 border border-stone-300 px-4 py-3" /></label>
          <button className="bg-[#171512] px-5 py-4 text-white">Request listing consultation</button>
        </form>}
      </section>
    </main>
  );
}

function Field({label, value, error, onChange, type = 'text'}: {label: string; value: string; error?: string; onChange: (value: string) => void; type?: string}) {
  return <label className="grid gap-2 text-sm font-medium">{label}<input type={type} value={value} onChange={(event) => onChange(event.target.value)} className="border border-stone-300 px-4 py-3" />{error && <span className="text-sm text-rose-700">{error}</span>}</label>;
}
