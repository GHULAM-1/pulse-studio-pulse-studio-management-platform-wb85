/* use client */
import { Book, ChevronRight, Search } from 'lucide-react';
import { Badge } from '@/components/Badge';
import { bookings, members, classSchedules } from '@/lib/mockData';

function getMemberName(memberId: string) {
  const member = members.find(m => m.id === memberId);
  return member ? member.name : 'Unknown Member';
}

function getClassInfo(classId: string) {
  const classInfo = classSchedules.find(c => c.date === classId);
  return classInfo ? `${classInfo.classType} on ${classInfo.date}` : 'Unknown Class';
}

export default function BookingsPage() {
  return (
    <div className="p-6 bg-slate-950 text-slate-100 min-h-screen">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold mb-6">Bookings</h1>
        <div className="flex items-center">
          <input
            type="text"
            className="bg-slate-800 text-slate-300 rounded px-3 py-2 mr-3"
            placeholder="Search bookings..."
          />
          <button className="text-slate-400 hover:text-white">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="grid gap-6">
        {bookings.map((booking, index) => (
          <div key={index} className="p-4 bg-slate-900 rounded-lg shadow-md flex justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-1">{getMemberName(booking.memberId)}</h2>
              <p className="text-slate-400">Booking: {getClassInfo(booking.classId)}</p>
              <Badge variant={booking.status === 'checked-in' ? 'success' : booking.status === 'booked' ? 'info' : 'warning'}>
                {booking.status}
              </Badge>
            </div>
            <div className="flex items-center">
              <button className="text-slate-400 hover:text-white">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
