interface BadgeProps {
  variant: 'success' | 'warning' | 'danger' | 'info' | 'default';
  children: React.ReactNode;
}

const variantStyles: Record<BadgeProps['variant'], string> = {
  success: 'bg-green-600 text-white',
  warning: 'bg-yellow-500 text-black',
  danger: 'bg-red-600 text-white',
  info: 'bg-blue-500 text-white',
  default: 'bg-slate-700 text-slate-100',
};

export function Badge({ variant, children }: BadgeProps) {
  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${variantStyles[variant]}`}>{children}</span>;
}
