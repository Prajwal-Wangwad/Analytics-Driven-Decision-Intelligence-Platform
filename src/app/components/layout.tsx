import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { Activity, TrendingUp, AlertTriangle, ListOrdered, Lightbulb } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const navItems = [
    { path: '/system-health', label: 'System Health', icon: Activity },
    { path: '/trends', label: 'Trends & Patterns', icon: TrendingUp },
    { path: '/operational-stress', label: 'Stress & Anomalies', icon: AlertTriangle },
    { path: '/priority-ranking', label: 'Priority Ranking', icon: ListOrdered },
    { path: '/recommendations', label: 'Recommendations', icon: Lightbulb },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-[1600px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl text-slate-900">Aadhaar Enrollment Intelligence</h1>
              <p className="text-sm text-slate-500 mt-0.5">Decision Support Platform</p>
            </div>
            <div className="text-sm text-slate-500">
              Last updated: {new Date().toLocaleDateString('en-IN', { 
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="flex space-x-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-3 text-sm transition-colors border-b-2 ${
                    isActive
                      ? 'text-blue-700 border-blue-700'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`
                }
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-[1600px] mx-auto px-6 py-6">
        {children}
      </main>
    </div>
  );
}
