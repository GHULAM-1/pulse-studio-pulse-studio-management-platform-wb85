import { Calendar, Users, DollarSign, Activity } from 'lucide-react';
import { StatCard } from '@/components/StatCard';
import { Badge } from '@/components/Badge';
import { classSchedules, members, bookings, packages } from '@/lib/mockData';

export default function Page() {
  return (
    <div className="p-6 bg-slate-950 text-slate-100 min-h-screen">
      <header>
        <h1 className="text-4xl font-bold mb-2">Pulse Studio Dashboard</h1>
        <p className="text-slate-400 mb-6">Welcome to your management platform</p>
      </header>

      <section className="grid grid-cols-2 gap-6 mb-8">
        <StatCard Icon={Calendar} label="Total Classes" value={classSchedules.length} />
        <StatCard Icon={Users} label="Total Members" value={members.length} />
        <StatCard Icon={Activity} label="Bookings Today" value={bookings.length} />
        <StatCard Icon={DollarSign} label="Payment Due" value="$240.00" />
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
        <div className="bg-slate-900 p-4 rounded-lg shadow">
          {bookings.slice(0, 5).map((booking, index) => (
            <div key={index} className="flex justify-between py-2">
              <span>Member ID: {booking.memberId}</span>
              <Badge variant={booking.status === 'checked-in' ? 'success' : 'info'}>{booking.status}</Badge>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Action Points Progress</h2>
        <div className="bg-slate-900 p-4 rounded-lg shadow">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex justify-between py-2 border-b border-slate-800">
              <span>Major Action Point {i + 1}</span>
              <Badge variant={i === 0 ? 'warning' : i === 1 ? 'info' : 'success'}>
                {i === 0 ? 'In Progress' : i === 1 ? 'Planned' : 'Done'}
              </Badge>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
