"use client";

import React, { useEffect, useState } from 'react';
import {
    LayoutDashboard,
    Calendar,
    Users,
    DollarSign,
    Settings,
    Bell,
    FileText,
    Gift,
    Inbox
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Sidebar() {
    const [userName, setUserName] = useState('Dr. Roberto');
    const [userRole, setUserRole] = useState('Ortodontista');
    const pathname = usePathname();

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedName = localStorage.getItem('user_name');
            const storedRole = localStorage.getItem('user_role');
            if (storedName) setUserName(storedName);
            if (storedRole === 'admin') setUserRole('Administrador');
        }
    }, []);

    const isActive = (path: string) => pathname === path;

    const navItems = [
        { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Agenda', path: '/dashboard/availability', icon: Calendar },
        { name: 'Documentos', path: '/dashboard/documents', icon: FileText },
        { name: 'Solicitações', path: '/dashboard/requests', icon: Inbox },
        { name: 'Notificações', path: '/dashboard/notifications', icon: Bell },
        { name: 'Prêmios', path: '/dashboard/rewards', icon: Gift },
        { name: 'Financeiro', path: '/dashboard/finance', icon: DollarSign }, // Placeholder
        { name: 'Configurações', path: '/dashboard/settings', icon: Settings }, // Placeholder
    ];

    return (
        <aside className="hidden lg:flex flex-col w-[280px] h-full bg-white dark:bg-[#1a2632] border-r border-[#f0f2f4] dark:border-[#2a3642] shrink-0 z-20">
            <div className="flex flex-col h-full p-4 justify-between">
                <div className="flex flex-col gap-4">
                    {/* User Profile in Sidebar */}
                    <div className="flex gap-3 items-center px-2 py-2">
                        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 bg-gray-200" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCLODPFUfjtOZ4wtq3astoMChd8KLn-BSNxasgRNJqC-q2GDvhh1VdGRgAVgZZVpNpgdo3BViEaZp3LczmpzeU3XsT4-N_go34jdRZZB8Lbf3GNKoufnnnK33nPUEQWGzGD6_6a_wPQK2EFsdzyAizkSUDxkZZ8W8b5FQDIIVE4bK4zxRY8wC-fEbgfFRQnB3_F1Jq-qldILpTEEPnSMpyIPhkWP9NAoJVe4cevt_2t15FHGaZlNaxXK_TV4nGfdn_WZLfGPh4q5A")' }}></div>
                        <div className="flex flex-col">
                            <h1 className="text-[#111418] dark:text-white text-base font-bold leading-normal">{userName}</h1>
                            <p className="text-secondary-text text-sm font-normal leading-normal">{userRole}</p>
                        </div>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-2 mt-4">
                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                href={item.path}
                                className={`flex items-center gap-3 px-3 py-2 rounded-xl transition-colors group ${isActive(item.path)
                                    ? 'bg-primary/10 dark:bg-primary/20'
                                    : 'hover:bg-[#f0f2f4] dark:hover:bg-[#2a3642]'
                                    }`}
                            >
                                <item.icon
                                    size={20}
                                    className={`${isActive(item.path)
                                        ? 'text-primary'
                                        : 'text-[#111418] dark:text-slate-300 group-hover:text-primary'
                                        }`}
                                />
                                <p className={`text-sm font-medium leading-normal ${isActive(item.path)
                                    ? 'text-primary dark:text-blue-300 font-bold'
                                    : 'text-[#111418] dark:text-slate-200'
                                    }`}>
                                    {item.name}
                                </p>
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex flex-col gap-2">
                    <button className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 bg-primary hover:bg-blue-700 transition-colors text-white text-sm font-bold leading-normal tracking-[0.015em] shadow-lg shadow-blue-500/30">
                        <span className="mr-2 text-[20px]">+</span>
                        <span className="truncate">Nova Consulta</span>
                    </button>
                    <button
                        onClick={() => {
                            if (typeof window !== 'undefined') {
                                localStorage.removeItem('user_role');
                                localStorage.removeItem('user_name');
                                window.location.href = '/login';
                            }
                        }}
                        className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl h-12 bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-600 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 transition-colors text-sm font-bold leading-normal tracking-[0.015em]"
                    >
                        Sair
                    </button>
                </div>
            </div>
        </aside>
    );
}
