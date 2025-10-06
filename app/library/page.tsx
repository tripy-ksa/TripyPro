
export default function LibraryPage() {
  // In a real app, fetch user entitlements + purchased guides
  const guides = [
    { id: 'riyadh-guide', title: 'دليل الرياض', type: 'PDF', status: 'متاح' },
    { id: 'winter-checklist', title: 'قائمة رحلة شتوية', type: 'Checklist', status: 'متاح' },
  ];
  return (
    <main className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-bold">مكتبتي</h2>
        <p className="opacity-80">الملفات الرقمية المرتبطة بحسابك.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {guides.map(g => (
          <div key={g.id} className="card">
            <div className="flex items-center justify-between">
              <div>
                <b>{g.title}</b><div className="opacity-70 text-sm">{g.type}</div>
              </div>
              <a className="btn" href="#">تحميل</a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
