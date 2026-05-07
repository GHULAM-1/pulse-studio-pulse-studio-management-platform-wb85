import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  Icon: LucideIcon;
  label: string;
  value: string | number;
  trend?: string;
}

export function StatCard({ Icon, label, value, trend }: StatCardProps) {
  return (
    <div className="bg-slate-900 border border-white/10 rounded-xl p-4 shadow">
      <div className="flex items-center mb-4">
        <Icon className="h-5 w-5 text-emerald-400" />
        <span className="ml-2 text-lg font-medium text-slate-100">{label}</span>
      </div>
      <div className="text-2xl font-bold text-slate-100">{value}</div>
      {trend && <div className="text-sm text-slate-400">{trend}</div>}
    </div>
  );
}
