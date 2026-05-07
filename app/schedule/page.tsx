/* use client */
import { Calendar, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/Badge';
import { classSchedules } from '@/lib/mockData';

export default function SchedulePage() {
  return (
    <div className="p-6 bg-slate-950 text-slate-100 min-h-screen">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold mb-6">Class Schedule</h1>
        <div className="flex items-center">
          <input
            type="text"
            className="bg-slate-800 text-slate-300 rounded px-3 py-2 mr-3"
            placeholder="Search classes..."
          />
          <button className="text-slate-400 hover:text-white">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="grid gap-6">
        {classSchedules.map((schedule, index) => (
          <div key={index} className="p-4 bg-slate-900 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-2">{schedule.classType}</h2>
            <p className="text-slate-400 mb-1">Instructor: {schedule.instructor}</p>
            <p className="text-slate-400">Time: {schedule.date} at {schedule.time}</p>
            <p className="text-slate-400">Room: {schedule.room}</p>
            <Badge variant={schedule.capacity > 0 ? 'info' : 'warning'}>
              {schedule.capacity > 0 ? 'Available' : 'Full'}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
