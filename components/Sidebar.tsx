"use client";

import React, { useEffect, useState } from 'react';
import { LayoutDashboard, Calendar, Users, DollarSign, Settings } from 'lucide-react';

export function Sidebar() {
    const [userName, setUserName] = useState('Dr. Roberto');
    const [userRole, setUserRole] = useState('Ortodontista');

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedName = localStorage.getItem('user_name');
            const storedRole = localStorage.getItem('user_role');
            if (storedName) setUserName(storedName);
            if (storedRole === 'admin') setUserRole('Administrador');
        }
    }, []);

    return (
        <aside className="hidden md:flex flex-col w-72 h-full bg-surface-light dark:bg-surface-dark border-r border-[#dee3e3] dark:border-[#2a3434] p-6 z-20">
            {/* Logo Area */}
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="bg-primary/20 p-2 rounded-xl">
                    <div className="text-primary font-bold text-xl">F</div>
                </div>
                <div className="flex flex-col">
                    <h1 className="text-text-main dark:text-white text-lg font-bold leading-tight">Finezza</h1>
                    <p className="text-text-secondary text-xs font-medium tracking-wide uppercase">Odontologia</p>
                </div>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-2 flex-1">
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary dark:text-primary transition-colors">
                    <LayoutDashboard size={24} />
                    <span className="text-sm font-bold">Dashboard</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-background-light dark:hover:bg-white/5 transition-colors group">
                    <Calendar size={24} className="group-hover:text-text-main dark:group-hover:text-white transition-colors" />
                    <span className="text-sm font-medium group-hover:text-text-main dark:group-hover:text-white transition-colors">Agenda</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-background-light dark:hover:bg-white/5 transition-colors group">
                    <Users size={24} className="group-hover:text-text-main dark:group-hover:text-white transition-colors" />
                    <span className="text-sm font-medium group-hover:text-text-main dark:group-hover:text-white transition-colors">Pacientes</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-background-light dark:hover:bg-white/5 transition-colors group">
                    <DollarSign size={24} className="group-hover:text-text-main dark:group-hover:text-white transition-colors" />
                    <span className="text-sm font-medium group-hover:text-text-main dark:group-hover:text-white transition-colors">Finanças</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:bg-background-light dark:hover:bg-white/5 transition-colors group">
                    <Settings size={24} className="group-hover:text-text-main dark:group-hover:text-white transition-colors" />
                    <span className="text-sm font-medium group-hover:text-text-main dark:group-hover:text-white transition-colors">Configurações</span>
                </a>
            </nav>

            {/* User Profile */}
            <div className="mt-auto pt-6 border-t border-[#dee3e3] dark:border-[#2a3434]">
                <div className="flex items-center gap-3 px-2">
                    <div
                        className="bg-center bg-no-repeat bg-cover rounded-full h-10 w-10 border-2 border-primary"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDlap0ZeUOhYVM50CpGyYnjuPyv2dyUyLZfsakEpKZt5J4MMhxccuhveYQEwVCXd802OEjcEE5nck8E0m40O-F49XuLcumvaJnCJ33_mE2Kzk6vJK6ej5ngoQd9jAdwiISA8zsroNdo4GC9JQVWtuNxzd-lH0nhOihMFt8EoVQtx1aVceGS3sQpl1E3f5XTgdHkADrnD88NPVpMqslVYHq3gD3Ff6jfDcovw8Kp0idm9odlzlnVlvLVddadQ0YkzmiGaGXmvgSvAg")' }}
                    ></div>
                    <div className="flex flex-col">
                        <p className="text-text-main dark:text-white text-sm font-bold">{userName}</p>
                        <p className="text-text-secondary text-xs">{userRole}</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
