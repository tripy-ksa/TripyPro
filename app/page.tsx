
export default function Home() {
  return (
    <main className="space-y-8">
      <section className="card">
        <h2 className="text-xl font-bold mb-2">منصّة ذكية للطلعات داخل مدينتك</h2>
        <p className="opacity-80">
          اكتشف مقاهي ومطاعم وأنشطة تناسب مزاجك ووقتك وميزانيتك، وأنشئ جدول يومك بضغطة.
        </p>
        <div className="mt-4 flex gap-3">
          <a href="/itinerary" className="btn">ابدأ التخطيط الآن</a>
          <a href="/library" className="btn">تصفّح مكتبتي</a>
        </div>
      </section>
      <section className="grid md:grid-cols-3 gap-4">
        <div className="card"><b>ذكاء اصطناعي</b><p className="opacity-80 mt-2">اقتراحات دقيقة حسب تفضيلاتك ومزاجك.</p></div>
        <div className="card"><b>أدلّة تريبي الرقمية</b><p className="opacity-80 mt-2">حمّل أدلة المدن والطلعات الموسمية.</p></div>
        <div className="card"><b>مجتمع</b><p className="opacity-80 mt-2">شارك تجاربك وانضم لطلعات جماعية.</p></div>
      </section>
    </main>
  );
}
