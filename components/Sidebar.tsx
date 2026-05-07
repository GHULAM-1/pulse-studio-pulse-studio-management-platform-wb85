"use client";

import { usePathname } from 'next/navigation';
import { Calendar, Users, Book, BarChart3, CreditCard, Briefcase } from 'lucide-react';

export function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', icon: BarChart3, path: '/' },
    { name: 'Class Schedule', icon: Calendar, path: '/schedule' },
    { name: 'Members', icon: Users, path: '/members' },
    { name: 'Bookings', icon: Book, path: '/bookings' },
    { name: 'Payments', icon: CreditCard, path: '/payments' },
  ];

  return (
    <div className="fixed w-60 bg-slate-900 h-full shadow-lg border-r border-white/10">
      <div className="p-6">
        <h1 className="text-2xl font-bold">Pulse Studio</h1>
        <p className="text-sm text-slate-400">Management Platform</p>
      </div>
      <nav className="mt-8 space-y-2">
        {navItems.map(item => (
          <a
            key={item.name}
            href={item.path}
            className={`flex items-center px-6 py-3 text-slate-100 hover:bg-slate-800 transition-colors ${
              pathname === item.path ? 'bg-slate-800' : ''
            }`}
          >
            <item.icon className="w-5 h-5 mr-3 text-slate-400" />
            {item.name}
          </a>
        ))}
      </nav>
    </div>
  );
}
