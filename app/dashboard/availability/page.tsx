"use client";

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { motion } from 'framer-motion';
import {
    Calendar,
    ChevronRight,
    Save,
    Copy,
    PlusCircle,
    ArrowRight,
    Trash2,
    Moon,
    Info
} from 'lucide-react';

export default function AvailabilityPage() {
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white h-screen overflow-hidden flex">
            <Sidebar />

            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Header / Navigation */}
                <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#282839] px-6 py-4 lg:px-10 bg-surface-dark/50 backdrop-blur-md sticky top-0 z-50">
                    <div className="flex items-center gap-4 text-white">
                        <h2 className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] hidden sm:block">Configurar Disponibilidade</h2>
                    </div>
                </header>

                <div className="flex-1 overflow-y-auto px-4 md:px-10 lg:px-40 py-8">
                    <div className="flex flex-col max-w-[1200px] mx-auto gap-8">
                        {/* Breadcrumbs & Heading */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                            className="flex flex-col gap-6"
                        >
                            <div className="flex flex-wrap gap-2 items-center text-sm">
                                <a className="text-text-secondary hover:text-primary transition-colors" href="/dashboard">Dashboard</a>
                                <ChevronRight size={16} className="text-text-secondary" />
                                <span className="text-text-main dark:text-white font-medium">Disponibilidade</span>
                            </div>
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                                <div className="flex flex-col gap-2 max-w-2xl">
                                    <h1 className="text-text-main dark:text-white text-3xl md:text-4xl font-bold tracking-tight">Configurar Disponibilidade</h1>
                                    <p className="text-text-secondary text-base font-light">
                                        Gerencie seus horários de atendimento padrão e configure as regras para plantões e atendimentos de urgência.
                                    </p>
                                </div>
                                <button className="flex items-center gap-2 bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-95">
                                    <Save size={20} />
                                    <span>Salvar Alterações</span>
                                </button>
                            </div>
                        </motion.div>

                        {/* Layout Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                            {/* Left Column: Weekly Schedule */}
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={fadeIn}
                                transition={{ delay: 0.1 }}
                                className="lg:col-span-2 flex flex-col gap-6"
                            >
                                <div className="bg-white dark:bg-[#1a2632] border border-[#f0f2f4] dark:border-[#282839] rounded-2xl p-6 md:p-8">
                                    <div className="flex items-center justify-between mb-8">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                                <Calendar size={24} />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-text-main dark:text-white">Atendimento Regular</h3>
                                                <p className="text-text-secondary text-sm">Defina seus dias e horários da semana.</p>
                                            </div>
                                        </div>
                                        <button className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                                            <Copy size={16} />
                                            Copiar anterior
                                        </button>
                                    </div>

                                    {/* Schedule Items */}
                                    <div className="flex flex-col gap-4">
                                        {/* Monday */}
                                        <div className="group flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl bg-gray-50 dark:bg-[#232333]/30 hover:bg-gray-100 dark:hover:bg-[#232333]/50 transition-colors border border-transparent hover:border-[#3b3b54]">
                                            <div className="flex items-center gap-4 min-w-[180px]">
                                                <input type="checkbox" defaultChecked className="w-5 h-5 text-primary rounded focus:ring-primary border-gray-300" />
                                                <span className="text-text-main dark:text-white font-semibold">Segunda-feira</span>
                                            </div>
                                            <div className="flex flex-1 flex-wrap items-center gap-3">
                                                <div className="flex items-center gap-2 bg-white dark:bg-[#111118] px-3 py-2 rounded-lg border border-gray-200 dark:border-[#282839] focus-within:border-primary transition-colors">
                                                    <span className="text-text-secondary text-xs uppercase font-bold tracking-wider">Das</span>
                                                    <input className="bg-transparent border-none text-text-main dark:text-white p-0 focus:ring-0 text-sm font-medium w-[70px]" type="time" defaultValue="08:00" />
                                                </div>
                                                <ArrowRight size={16} className="text-text-secondary" />
                                                <div className="flex items-center gap-2 bg-white dark:bg-[#111118] px-3 py-2 rounded-lg border border-gray-200 dark:border-[#282839] focus-within:border-primary transition-colors">
                                                    <span className="text-text-secondary text-xs uppercase font-bold tracking-wider">Até</span>
                                                    <input className="bg-transparent border-none text-text-main dark:text-white p-0 focus:ring-0 text-sm font-medium w-[70px]" type="time" defaultValue="18:00" />
                                                </div>
                                            </div>
                                            <button className="text-text-secondary hover:text-primary p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-[#3b3b54] transition-colors">
                                                <PlusCircle size={20} />
                                            </button>
                                        </div>

                                        {/* Tuesday */}
                                        <div className="group flex flex-col md:flex-row md:items-start justify-between gap-4 p-4 rounded-xl bg-gray-50 dark:bg-[#232333]/30 hover:bg-gray-100 dark:hover:bg-[#232333]/50 transition-colors border border-transparent hover:border-[#3b3b54]">
                                            <div className="flex items-center gap-4 min-w-[180px] pt-2">
                                                <input type="checkbox" defaultChecked className="w-5 h-5 text-primary rounded focus:ring-primary border-gray-300" />
                                                <span className="text-text-main dark:text-white font-semibold">Terça-feira</span>
                                            </div>
                                            <div className="flex flex-col gap-3 flex-1">
                                                <div className="flex flex-wrap items-center gap-3">
                                                    <div className="flex items-center gap-2 bg-white dark:bg-[#111118] px-3 py-2 rounded-lg border border-gray-200 dark:border-[#282839]">
                                                        <span className="text-text-secondary text-xs uppercase font-bold tracking-wider">Das</span>
                                                        <input className="bg-transparent border-none text-text-main dark:text-white p-0 focus:ring-0 text-sm font-medium w-[70px]" type="time" defaultValue="08:00" />
                                                    </div>
                                                    <ArrowRight size={16} className="text-text-secondary" />
                                                    <div className="flex items-center gap-2 bg-white dark:bg-[#111118] px-3 py-2 rounded-lg border border-gray-200 dark:border-[#282839]">
                                                        <span className="text-text-secondary text-xs uppercase font-bold tracking-wider">Até</span>
                                                        <input className="bg-transparent border-none text-text-main dark:text-white p-0 focus:ring-0 text-sm font-medium w-[70px]" type="time" defaultValue="12:00" />
                                                    </div>
                                                    <button className="text-red-400 hover:text-red-300 p-1.5 rounded-lg hover:bg-red-400/10 transition-colors ml-auto md:ml-0">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                                <div className="flex flex-wrap items-center gap-3">
                                                    <div className="flex items-center gap-2 bg-white dark:bg-[#111118] px-3 py-2 rounded-lg border border-gray-200 dark:border-[#282839]">
                                                        <span className="text-text-secondary text-xs uppercase font-bold tracking-wider">Das</span>
                                                        <input className="bg-transparent border-none text-text-main dark:text-white p-0 focus:ring-0 text-sm font-medium w-[70px]" type="time" defaultValue="14:00" />
                                                    </div>
                                                    <ArrowRight size={16} className="text-text-secondary" />
                                                    <div className="flex items-center gap-2 bg-white dark:bg-[#111118] px-3 py-2 rounded-lg border border-gray-200 dark:border-[#282839]">
                                                        <span className="text-text-secondary text-xs uppercase font-bold tracking-wider">Até</span>
                                                        <input className="bg-transparent border-none text-text-main dark:text-white p-0 focus:ring-0 text-sm font-medium w-[70px]" type="time" defaultValue="18:00" />
                                                    </div>
                                                    <button className="text-red-400 hover:text-red-300 p-1.5 rounded-lg hover:bg-red-400/10 transition-colors ml-auto md:ml-0">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                            <button className="text-text-secondary hover:text-primary p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-[#3b3b54] transition-colors self-start">
                                                <PlusCircle size={20} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Right Column: 24h & Emergency */}
                            <motion.div
                                initial="hidden"
                                animate="visible"
                                variants={fadeIn}
                                transition={{ delay: 0.2 }}
                                className="lg:col-span-1 flex flex-col gap-6 sticky top-28"
                            >
                                {/* 24h Toggle Card */}
                                <div className="relative overflow-hidden bg-[#151520] border border-primary/30 rounded-2xl p-6 md:p-8 shadow-xl shadow-black/40">
                                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 blur-[80px] rounded-full pointer-events-none"></div>
                                    <div className="relative z-10 flex flex-col gap-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3 text-primary">
                                                <Moon size={28} />
                                                <h3 className="text-lg font-bold text-white tracking-wide">Plantão 24h</h3>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input type="checkbox" defaultChecked className="sr-only peer" />
                                                <div className="w-12 h-7 bg-[#3b3b54] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-primary"></div>
                                            </label>
                                        </div>
                                        <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 flex items-start gap-3">
                                            <Info size={16} className="text-primary mt-0.5" />
                                            <p className="text-xs text-blue-100/80 leading-relaxed">
                                                Quando ativado, os pacientes poderão agendar horários fora da sua grade regular, sujeitos a uma taxa adicional.
                                            </p>
                                        </div>
                                        <hr className="border-white/10" />
                                        <div className="flex flex-col gap-5">
                                            <div className="flex flex-col gap-2">
                                                <label className="text-sm font-semibold text-white/90">Horário de Corte</label>
                                                <p className="text-xs text-text-secondary mb-1">A partir de que horas é considerado plantão?</p>
                                                <div className="flex items-center bg-[#111118] border border-[#3b3b54] rounded-lg px-4 py-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                                                    <Moon size={18} className="text-text-secondary mr-3" />
                                                    <input className="bg-transparent border-none text-white w-full p-0 focus:ring-0 font-medium" type="time" defaultValue="20:00" />
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <label className="text-sm font-semibold text-white/90">Valor Adicional</label>
                                                <p className="text-xs text-text-secondary mb-1">Taxa fixa cobrada por agendamento de urgência.</p>
                                                <div className="flex items-center bg-[#111118] border border-[#3b3b54] rounded-lg px-4 py-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                                                    <span className="text-text-secondary font-bold mr-2">R$</span>
                                                    <input className="bg-transparent border-none text-white w-full p-0 focus:ring-0 font-bold text-lg" placeholder="0,00" type="number" defaultValue="250.00" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Preview Card */}
                                <div className="bg-white dark:bg-[#1a2632] border border-[#f0f2f4] dark:border-[#282839] rounded-2xl p-6 flex flex-col gap-4">
                                    <h4 className="text-text-main dark:text-white font-bold text-sm uppercase tracking-wider">Visualização do Paciente</h4>
                                    <div className="bg-gray-50 dark:bg-background-dark rounded-xl p-4 border border-gray-200 dark:border-[#282839]">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-xs text-text-secondary">Hoje</span>
                                            <span className="text-xs text-primary font-bold">24h Ativo</span>
                                        </div>
                                        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                                            <div className="flex-none bg-gray-200 dark:bg-[#282839] text-text-secondary rounded-lg px-3 py-2 text-xs line-through opacity-50">18:00</div>
                                            <div className="flex-none bg-gray-200 dark:bg-[#282839] text-text-secondary rounded-lg px-3 py-2 text-xs line-through opacity-50">19:00</div>
                                            <div className="flex-none bg-primary text-white rounded-lg px-3 py-2 text-xs border border-primary shadow-lg shadow-primary/20">20:30 *</div>
                                            <div className="flex-none bg-gray-200 dark:bg-[#282839] text-text-main dark:text-white rounded-lg px-3 py-2 text-xs border border-gray-300 dark:border-white/10">21:00 *</div>
                                        </div>
                                        <p className="text-[10px] text-text-secondary mt-2 italic">* Inclui taxa de R$ 250,00</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
