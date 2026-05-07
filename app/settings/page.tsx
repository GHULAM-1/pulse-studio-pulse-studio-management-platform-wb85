export default function SettingsPage() {
  return (
    <div className="p-6 bg-slate-950 text-slate-100 min-h-screen">
      <header>
        <h1 className="text-3xl font-bold mb-6">Settings</h1>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Profile Settings</h2>
        <div className="bg-slate-900 p-4 rounded-lg shadow">
          <p className="text-slate-400">Manage your personal information and account details here.</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Branch Management</h2>
        <div className="bg-slate-900 p-4 rounded-lg shadow">
          <p className="text-slate-400">Set branch details and manage branch accessibility controls.</p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Notification Settings</h2>
        <div className="bg-slate-900 p-4 rounded-lg shadow">
          <p className="text-slate-400">Customize how and when you receive notifications from the platform.</p>
        </div>
      </section>
    </div>
  );
}
