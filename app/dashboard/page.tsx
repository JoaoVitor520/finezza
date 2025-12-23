"use client";

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { KPICard, AppointmentItem } from '@/components/DashboardWidgets';
import {
    Search,
    Bell,
    Settings,
    DollarSign,
    Users,
    Calendar,
    Activity
} from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function DashboardPage() {
    const { appointments } = useApp();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white h-screen overflow-hidden flex">
            <Sidebar />

            <main className="flex-1 h-full overflow-y-auto relative scroll-smooth">
                {/* Header */}
                <header className="flex items-center justify-between px-8 py-5 border-b border-[#f0f2f4] dark:border-[#2a3642] bg-white/80 dark:bg-[#1a2632]/80 backdrop-blur-md z-10 sticky top-0">
                    <div className="flex flex-col">
                        <h2 className="text-2xl font-bold text-[#111418] dark:text-white tracking-tight">Bem-vindo, Dr. Roberto</h2>
                        <p className="text-sm text-secondary-text font-medium">Resumo de performance · Outubro 2023</p>
                    </div>
                    <div className="flex items-center gap-6">
                        {/* Search */}
                        <div className="hidden md:flex items-center bg-[#f0f2f4] dark:bg-[#2a3642] rounded-full px-4 py-2.5 border border-transparent focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all w-64">
                            <Search className="text-secondary-text" size={20} />
                            <input className="bg-transparent border-none outline-none text-sm ml-2 w-full text-[#111418] dark:text-slate-200 placeholder-secondary-text focus:ring-0 p-0" placeholder="Buscar pacientes..." type="text" />
                        </div>
                        {/* Actions */}
                        <div className="flex items-center gap-3">
                            <button className="size-10 flex items-center justify-center rounded-full bg-[#f0f2f4] dark:bg-[#2a3642] text-secondary-text hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors relative">
                                <Bell size={20} />
                                <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-[#1a2632]"></span>
                            </button>
                            <button className="size-10 flex items-center justify-center rounded-full bg-[#f0f2f4] dark:bg-[#2a3642] text-secondary-text hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                <Settings size={20} />
                            </button>
                            <div className="h-8 w-px bg-[#f0f2f4] dark:bg-[#2a3642] mx-1"></div>
                            <div className="size-10 rounded-full bg-cover bg-center border-2 border-primary/30 cursor-pointer" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCLODPFUfjtOZ4wtq3astoMChd8KLn-BSNxasgRNJqC-q2GDvhh1VdGRgAVgZZVpNpgdo3BViEaZp3LczmpzeU3XsT4-N_go34jdRZZB8Lbf3GNKoufnnnK33nPUEQWGzGD6_6a_wPQK2EFsdzyAizkSUDxkZZ8W8b5FQDIIVE4bK4zxRY8wC-fEbgfFRQnB3_F1Jq-qldILpTEEPnSMpyIPhkWP9NAoJVe4cevt_2t15FHGaZlNaxXK_TV4nGfdn_WZLfGPh4q5A")' }}></div>
                        </div>
                    </div>
                </header>

                {/* Content */}
                <div className="p-8 max-w-7xl mx-auto space-y-8">
                    {/* KPI Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <KPICard
                            title="Faturamento"
                            value="R$ 45.200"
                            badgeText="+12%"
                            badgeColor="bg-green-50 text-green-600"
                            icon={DollarSign}
                        />
                        <KPICard
                            title="Pacientes"
                            value="128"
                            badgeText="+5%"
                            badgeColor="bg-green-50 text-green-600"
                            icon={Users}
                        />
                        <KPICard
                            title="Consultas"
                            value="42"
                            badgeText="-2%"
                            badgeColor="bg-rose-50 text-rose-600"
                            icon={Calendar}
                        />
                        <KPICard
                            title="Eficiência"
                            value="94%"
                            badgeText="+1%"
                            badgeColor="bg-green-50 text-green-600"
                            icon={Activity}
                        />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Appointments List */}
                        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-[#1a2632] p-6 shadow-sm border border-[#f0f2f4] dark:border-[#2a3642]">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-[#111418] dark:text-white">Agenda de Hoje</h3>
                                <a href="#" className="text-xs font-bold text-primary hover:text-blue-600 uppercase tracking-wider">Ver tudo</a>
                            </div>
                            <div className="flex flex-col gap-4">
                                {appointments.length > 0 ? (
                                    appointments.map((app) => (
                                        <AppointmentItem
                                            key={app.id}
                                            patientName={app.patientName}
                                            treatment={app.specialty}
                                            time={app.time}
                                            period={parseInt(app.time.split(':')[0]) >= 12 ? 'PM' : 'AM'}
                                            status={app.status === 'Confirmado' ? 'Confirmado' : 'Aguardando'}
                                            imageUrl={`https://ui-avatars.com/api/?name=${app.patientName}&background=random`}
                                        />
                                    ))
                                ) : (
                                    <p className="text-center text-slate-500 py-8">Nenhuma consulta agendada.</p>
                                )}
                            </div>
                        </div>

                        {/* Notifications / Urgency */}
                        <div className="flex flex-col gap-6">
                            <div className="rounded-2xl bg-gradient-to-br from-rose-500 to-rose-600 p-6 shadow-lg text-white relative overflow-hidden">
                                <div className="absolute -right-10 -top-10 size-40 bg-white/10 rounded-full blur-2xl"></div>
                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-4">
                                        <h3 className="text-lg font-bold">Urgência</h3>
                                        <span className="bg-white/20 px-2 py-1 rounded-lg text-xs font-bold animate-pulse">Agora</span>
                                    </div>
                                    <p className="text-white/90 text-sm mb-6">Paciente Ricardo Alves relatando dor intensa no dente 36 (pós-operatório).</p>
                                    <button className="w-full py-3 bg-white text-rose-600 font-bold rounded-xl shadow-sm hover:bg-slate-50 transition-colors">
                                        Ver Prontuário
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
