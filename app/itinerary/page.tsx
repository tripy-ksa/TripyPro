
'use client';
import { useState } from 'react';

export default function ItineraryPage() {
  const [city, setCity] = useState('الرياض');
  const [mood, setMood] = useState('هادئ');
  const [budget, setBudget] = useState('متوسط');
  const [hours, setHours] = useState(6);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    setResult(null);
    const res = await fetch('/api/ai/itinerary', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ city, mood, budget, hours })
    });
    const data = await res.json();
    setResult(data);
    setLoading(false);
  }

  return (
    <main className="space-y-6">
      <div className="card space-y-4">
        <h2 className="text-xl font-bold">مولّد المسارات</h2>
        <div className="grid md:grid-cols-4 gap-3">
          <input className="input" placeholder="المدينة" value={city} onChange={e=>setCity(e.target.value)} />
          <select className="input" value={mood} onChange={e=>setMood(e.target.value)}>
            <option>هادئ</option><option>عملي</option><option>اجتماعي</option><option>عائلي</option>
          </select>
          <select className="input" value={budget} onChange={e=>setBudget(e.target.value)}>
            <option>اقتصادي</option><option>متوسط</option><option>مرتفع</option>
          </select>
          <input type="number" className="input" value={hours} onChange={e=>setHours(parseInt(e.target.value||'0'))} />
        </div>
        <button className="btn" onClick={generate} disabled={loading}>{loading?'يُولّد...':'ولّد المسار'}</button>
      </div>

      {result && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold mb-2">الاقتراح</h3>
            <pre className="whitespace-pre-wrap text-sm opacity-90">{JSON.stringify(result.plan, null, 2)}</pre>
          </div>
          {result.map && (
            <div className="card">
              <b>خريطة (وهميّة الآن)</b>
              <p className="opacity-80 mt-2">أضف خريطة هنا لاحقًا (Leaflet/Mapbox).</p>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
