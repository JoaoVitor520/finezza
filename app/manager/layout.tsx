"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Users,
    Calendar,
    DollarSign,
    BarChart,
    LogOut,
    Stethoscope
} from 'lucide-react';

export default function ManagerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    const isActive = (path: string) => pathname === path;

    const navItems = [
        { name: 'Dashboard', path: '/manager/dashboard', icon: LayoutDashboard },
        { name: 'Dentistas', path: '/manager/dentists', icon: Stethoscope },
        { name: 'Pacientes', path: '/manager/patients', icon: Users }, // Placeholder
        { name: 'Agenda', path: '/manager/schedule', icon: Calendar }, // Placeholder
        { name: 'Financeiro', path: '/manager/finance', icon: DollarSign }, // Placeholder
        { name: 'Relatórios', path: '/manager/reports', icon: BarChart }, // Placeholder
    ];

    return (
        <div className="flex h-screen w-full bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display overflow-hidden antialiased">
            {/* Sidebar */}
            <aside className="hidden lg:flex w-72 flex-col justify-between border-r border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-surface-dark/50 backdrop-blur-xl p-6 transition-all duration-300">
                <div className="flex flex-col gap-8">
                    {/* Logo */}
                    <div className="flex items-center gap-3 px-2">
                        <div className="flex items-center justify-center size-10 rounded-full bg-gradient-to-br from-primary to-[#098a85] shadow-lg shadow-primary/20 text-background-dark">
                            <Stethoscope size={24} />
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">Finezza</h1>
                            <p className="text-xs font-medium text-slate-500 dark:text-primary/80 uppercase tracking-widest">Gestão</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex flex-col gap-2">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive(item.path)
                                        ? 'bg-primary/10 text-primary dark:text-primary shadow-sm border border-primary/20'
                                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                            >
                                <item.icon size={24} className={isActive(item.path) ? 'filled' : ''} />
                                <span className="text-sm font-semibold">{item.name}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex flex-col gap-4">
                    <div className="px-2">
                        <div className="p-4 rounded-xl bg-gradient-to-br from-slate-900 to-slate-800 dark:from-surface-dark dark:to-[#0f1f1e] border border-slate-200 dark:border-slate-700/50 relative overflow-hidden group cursor-pointer">
                            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Users size={40} className="text-white" />
                            </div>
                            <p className="text-xs text-slate-400 font-medium mb-1">Status da Clínica</p>
                            <p className="text-sm text-white font-bold flex items-center gap-2">
                                <span className="size-2 rounded-full bg-green-500 animate-pulse"></span>
                                Excelência Premium
                            </p>
                        </div>
                    </div>
                    <div className="border-t border-slate-200 dark:border-slate-800 pt-4 px-2">
                        <Link href="/" className="group flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-all duration-200">
                            <LogOut size={24} />
                            <span className="text-sm font-medium">Sair do Sistema</span>
                        </Link>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
                {children}
            </main>
        </div>
    );
}
