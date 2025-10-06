
export default function AccountPage() {
  // Placeholder; integrate Supabase Auth later
  const user = { email: 'you@tripy.sa', plan: 'TRiPY Plus (تجريبي)' };
  return (
    <main className="space-y-4">
      <div className="card">
        <h2 className="text-xl font-bold">حسابي</h2>
        <p className="opacity-80">مرحبًا، {user.email}</p>
      </div>
      <div className="card">
        <b>الاشتراك:</b> <span className="ml-2 opacity-80">{user.plan}</span>
      </div>
    </main>
  );
}
