"use client";

import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { motion } from 'framer-motion';
import {
    Check,
    ChevronRight,
    Bell,
    AlertTriangle,
    FileText,
    File,
    RefreshCw,
    CheckCircle,
    Search,
    Settings,
    MessageSquare,
    Menu,
    Filter,
    Inbox
} from 'lucide-react';

export default function NotificationsPage() {
    const [filter, setFilter] = useState('Todas');

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white h-screen overflow-hidden flex">
            <Sidebar />

            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Top Navbar */}
                <header className="flex items-center justify-between whitespace-nowrap bg-white dark:bg-[#1a2632] border-b border-[#f0f2f4] dark:border-[#2a3642] px-8 py-4 shrink-0 z-10">
                    <div className="flex items-center gap-8 w-full max-w-[600px]">
                        <button className="lg:hidden text-[#111418] dark:text-white">
                            <Menu size={24} />
                        </button>
                        <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Central de Notificações</h2>

                        <label className="hidden md:flex flex-col min-w-40 h-10 w-full max-w-sm ml-8">
                            <div className="flex w-full flex-1 items-stretch rounded-xl h-full focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                                <div className="text-[#637588] flex border-none bg-[#f0f2f4] dark:bg-[#2a3642] items-center justify-center pl-4 rounded-l-xl border-r-0">
                                    <Search size={20} />
                                </div>
                                <input className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#111418] dark:text-white dark:placeholder:text-gray-500 focus:outline-0 focus:ring-0 border-none bg-[#f0f2f4] dark:bg-[#2a3642] focus:border-none h-full placeholder:text-[#637588] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="Buscar notificação..." />
                            </div>
                        </label>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="flex items-center justify-center rounded-xl size-10 bg-[#f0f2f4] dark:bg-[#2a3642] text-[#111418] dark:text-white hover:bg-[#e0e2e4] dark:hover:bg-[#3a4652] transition-colors">
                            <Settings size={20} />
                        </button>
                        <button className="flex items-center justify-center rounded-xl size-10 bg-[#f0f2f4] dark:bg-[#2a3642] text-[#111418] dark:text-white hover:bg-[#e0e2e4] dark:hover:bg-[#3a4652] transition-colors relative">
                            <MessageSquare size={20} />
                            <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border border-white dark:border-[#2a3642]"></span>
                        </button>
                    </div>
                </header>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="flex flex-col max-w-[1000px] mx-auto gap-6">
                        {/* Page Heading */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
                        >
                            <div className="flex flex-col gap-2">
                                <h1 className="text-[#111418] dark:text-white text-3xl md:text-4xl font-extrabold leading-tight tracking-[-0.033em]">Suas Notificações</h1>
                                <p className="text-secondary-text text-base font-normal">Gerencie suas solicitações e avisos recentes</p>
                            </div>
                            <button className="flex shrink-0 items-center justify-center overflow-hidden rounded-xl h-10 px-5 bg-white dark:bg-[#2a3642] border border-[#f0f2f4] dark:border-transparent text-primary dark:text-blue-300 text-sm font-bold shadow-sm hover:shadow hover:bg-gray-50 dark:hover:bg-[#32404d] transition-all">
                                <Check size={18} className="mr-2" />
                                <span className="truncate">Marcar todas como lidas</span>
                            </button>
                        </motion.div>

                        {/* Filter Chips */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="flex gap-2 flex-wrap pb-2 border-b border-[#f0f2f4] dark:border-[#2a3642]"
                        >
                            {['Todas', 'Não lidas', 'Solicitações', 'Urgentes'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setFilter(item)}
                                    className={`flex h-9 items-center justify-center gap-x-2 rounded-xl px-4 transition-transform active:scale-95 ${filter === item
                                            ? 'bg-[#111418] dark:bg-white text-white dark:text-[#111418] font-bold'
                                            : 'bg-[#e5ebf1] dark:bg-[#2a3642] text-[#111418] dark:text-gray-300 hover:bg-[#dbe2e9] dark:hover:bg-[#3a4652] font-medium'
                                        }`}
                                >
                                    <p className="text-sm leading-normal">{item}</p>
                                    {item === 'Não lidas' && <span className="bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>}
                                </button>
                            ))}
                        </motion.div>

                        {/* Notifications List */}
                        <div className="flex flex-col gap-3">
                            {/* Item 1: Urgent */}
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={fadeIn}
                                transition={{ duration: 0.4, delay: 0.2 }}
                                className="group relative flex flex-col md:flex-row gap-4 bg-white dark:bg-[#1e2a36] px-5 py-4 rounded-2xl shadow-sm border-l-4 border-red-500 hover:shadow-md hover:scale-[1.01] transition-all duration-200 cursor-pointer"
                            >
                                <div className="flex items-start gap-4 flex-1">
                                    <div className="flex items-center justify-center rounded-xl bg-red-50 dark:bg-red-900/20 shrink-0 size-12 text-red-600 dark:text-red-400">
                                        <AlertTriangle size={24} />
                                    </div>
                                    <div className="flex flex-col justify-center gap-1">
                                        <div className="flex items-center gap-2">
                                            <p className="text-[#111418] dark:text-white text-base font-bold leading-normal">Solicitação de Urgência</p>
                                            <span className="bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 text-xs font-bold px-2 py-0.5 rounded-md">Pendente</span>
                                        </div>
                                        <p className="text-secondary-text text-sm font-normal leading-normal">Paciente: <span className="font-semibold text-slate-700 dark:text-slate-300">Ana Silva</span> - Dor intensa pós-operatória (Extração Sisos)</p>
                                    </div>
                                </div>
                                <div className="flex items-center md:flex-col md:items-end justify-between md:justify-center gap-2 shrink-0">
                                    <p className="text-secondary-text text-xs font-medium bg-[#f0f2f4] dark:bg-[#2a3642] px-2 py-1 rounded-md">5 min atrás</p>
                                    <ChevronRight className="text-gray-300 group-hover:text-primary transition-colors" size={20} />
                                </div>
                            </motion.div>

                            {/* Item 2: New Prescription */}
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={fadeIn}
                                transition={{ duration: 0.4, delay: 0.3 }}
                                className="group relative flex flex-col md:flex-row gap-4 bg-white dark:bg-[#1e2a36] px-5 py-4 rounded-2xl shadow-sm border-l-4 border-primary hover:shadow-md hover:scale-[1.01] transition-all duration-200 cursor-pointer"
                            >
                                <div className="flex items-start gap-4 flex-1">
                                    <div className="flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 shrink-0 size-12 text-primary">
                                        <FileText size={24} />
                                    </div>
                                    <div className="flex flex-col justify-center gap-1">
                                        <div className="flex items-center gap-2">
                                            <p className="text-[#111418] dark:text-white text-base font-bold leading-normal">Nova Solicitação de Receita</p>
                                            <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                                        </div>
                                        <p className="text-secondary-text text-sm font-normal leading-normal">Paciente: <span className="font-semibold text-slate-700 dark:text-slate-300">Carlos Mendes</span> - Solicita renovação de Amoxicilina 875mg</p>
                                    </div>
                                </div>
                                <div className="flex items-center md:flex-col md:items-end justify-between md:justify-center gap-2 shrink-0">
                                    <p className="text-secondary-text text-xs font-medium bg-[#f0f2f4] dark:bg-[#2a3642] px-2 py-1 rounded-md">20 min atrás</p>
                                    <ChevronRight className="text-gray-300 group-hover:text-primary transition-colors" size={20} />
                                </div>
                            </motion.div>

                            {/* Item 3: Document Request */}
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={fadeIn}
                                transition={{ duration: 0.4, delay: 0.4 }}
                                className="group relative flex flex-col md:flex-row gap-4 bg-white dark:bg-[#1e2a36] px-5 py-4 rounded-2xl shadow-sm border-l-4 border-primary hover:shadow-md hover:scale-[1.01] transition-all duration-200 cursor-pointer"
                            >
                                <div className="flex items-start gap-4 flex-1">
                                    <div className="flex items-center justify-center rounded-xl bg-blue-50 dark:bg-blue-900/20 shrink-0 size-12 text-primary">
                                        <File size={24} />
                                    </div>
                                    <div className="flex flex-col justify-center gap-1">
                                        <div className="flex items-center gap-2">
                                            <p className="text-[#111418] dark:text-white text-base font-bold leading-normal">Solicitação de Atestado</p>
                                            <span className="size-2 rounded-full bg-primary animate-pulse"></span>
                                        </div>
                                        <p className="text-secondary-text text-sm font-normal leading-normal">Paciente: <span className="font-semibold text-slate-700 dark:text-slate-300">João Souza</span> - Requer atestado de comparecimento (14:00 - 15:30)</p>
                                    </div>
                                </div>
                                <div className="flex items-center md:flex-col md:items-end justify-between md:justify-center gap-2 shrink-0">
                                    <p className="text-secondary-text text-xs font-medium bg-[#f0f2f4] dark:bg-[#2a3642] px-2 py-1 rounded-md">1h atrás</p>
                                    <ChevronRight className="text-gray-300 group-hover:text-primary transition-colors" size={20} />
                                </div>
                            </motion.div>

                            {/* Item 4: System */}
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={fadeIn}
                                transition={{ duration: 0.4, delay: 0.5 }}
                                className="group relative flex flex-col md:flex-row gap-4 bg-[#fcfcfd] dark:bg-[#1a2632] px-5 py-4 rounded-2xl border border-transparent dark:border-[#2a3642] hover:bg-white dark:hover:bg-[#1e2a36] hover:shadow-sm transition-all duration-200 cursor-pointer opacity-80 hover:opacity-100"
                            >
                                <div className="flex items-start gap-4 flex-1">
                                    <div className="flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 shrink-0 size-12 text-gray-500">
                                        <RefreshCw size={24} />
                                    </div>
                                    <div className="flex flex-col justify-center gap-1">
                                        <p className="text-[#111418] dark:text-gray-300 text-base font-medium leading-normal">Atualização do Sistema</p>
                                        <p className="text-secondary-text text-sm font-normal leading-normal">Novas funcionalidades adicionadas ao módulo Financeiro.</p>
                                    </div>
                                </div>
                                <div className="flex items-center md:flex-col md:items-end justify-between md:justify-center gap-2 shrink-0">
                                    <p className="text-secondary-text text-xs font-medium">3h atrás</p>
                                    <ChevronRight className="text-gray-300" size={20} />
                                </div>
                            </motion.div>

                            {/* Item 5: Old */}
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={fadeIn}
                                transition={{ duration: 0.4, delay: 0.6 }}
                                className="group relative flex flex-col md:flex-row gap-4 bg-[#fcfcfd] dark:bg-[#1a2632] px-5 py-4 rounded-2xl border border-transparent dark:border-[#2a3642] hover:bg-white dark:hover:bg-[#1e2a36] hover:shadow-sm transition-all duration-200 cursor-pointer opacity-70 hover:opacity-100"
                            >
                                <div className="flex items-start gap-4 flex-1">
                                    <div className="flex items-center justify-center rounded-xl bg-green-50 dark:bg-green-900/10 shrink-0 size-12 text-green-600 dark:text-green-500">
                                        <CheckCircle size={24} />
                                    </div>
                                    <div className="flex flex-col justify-center gap-1">
                                        <p className="text-[#111418] dark:text-gray-300 text-base font-medium leading-normal">Consulta Finalizada</p>
                                        <p className="text-secondary-text text-sm font-normal leading-normal">Paciente: <span className="font-semibold text-slate-600 dark:text-slate-400">Maria Oliveira</span> - Profilaxia realizada com sucesso.</p>
                                    </div>
                                </div>
                                <div className="flex items-center md:flex-col md:items-end justify-between md:justify-center gap-2 shrink-0">
                                    <p className="text-secondary-text text-xs font-medium">Ontem</p>
                                    <ChevronRight className="text-gray-300" size={20} />
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
