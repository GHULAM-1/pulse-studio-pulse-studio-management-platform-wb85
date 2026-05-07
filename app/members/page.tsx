/* use client */
import { Users, ChevronRight, Search } from 'lucide-react';
import { Badge } from '@/components/Badge';
import { members } from '@/lib/mockData';

export default function MembersPage() {
  return (
    <div className="p-6 bg-slate-950 text-slate-100 min-h-screen">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold mb-6">Member Management</h1>
        <div className="flex items-center">
          <input
            type="text"
            className="bg-slate-800 text-slate-300 rounded px-3 py-2 mr-3"
            placeholder="Search members..."
          />
          <button className="text-slate-400 hover:text-white">
            <Search className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="grid gap-6">
        {members.map((member) => (
          <div key={member.id} className="p-4 bg-slate-900 rounded-lg shadow-md flex justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-1">{member.name}</h2>
              <p className="text-slate-400">Contact: {member.contactInfo}</p>
              <p className="text-slate-400">Package: {member.packageDetails}</p>
              <Badge variant="info">Classes Remaining: {member.classesRemaining}</Badge>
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
