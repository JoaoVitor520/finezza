"use client";

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { motion } from 'framer-motion';
import {
    Trophy,
    Plus,
    ChevronRight,
    Trash2,
    Users,
    Image as ImageIcon,
    Lock,
    Gift
} from 'lucide-react';

export default function RewardsPage() {
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white h-screen overflow-hidden flex">
            <Sidebar />

            <main className="flex-1 flex flex-col md:flex-row max-w-[1440px] mx-auto w-full p-4 md:p-8 gap-8 overflow-y-auto">
                {/* Left Sidebar: List of Levels */}
                <motion.aside
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    className="w-full md:w-80 lg:w-96 flex-shrink-0 flex flex-col gap-6"
                >
                    {/* Breadcrumbs */}
                    <div className="flex flex-wrap gap-2 px-1">
                        <a className="text-secondary-text hover:text-primary transition-colors text-sm font-medium" href="/dashboard">Dashboard</a>
                        <span className="text-secondary-text text-sm font-medium">/</span>
                        <span className="text-text-main dark:text-white text-sm font-medium">Prêmios</span>
                    </div>
                    <div className="flex flex-col gap-2">
                        <h1 className="text-text-main dark:text-white text-3xl font-bold tracking-tight">Prêmios de Indicação</h1>
                        <p className="text-secondary-text text-sm leading-relaxed">Gerencie os níveis de fidelidade e recompense seus pacientes promotores.</p>
                    </div>

                    {/* List Container */}
                    <div className="flex flex-col gap-4 bg-white dark:bg-[#162221] rounded-2xl p-4 border border-gray-200 dark:border-[#283938]">
                        <div className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-[#283938]">
                            <span className="text-secondary-text text-xs font-bold uppercase tracking-wider">Níveis Ativos</span>
                            <button className="text-primary hover:text-blue-600 text-sm font-bold flex items-center gap-1">
                                <Plus size={18} />
                                Novo Nível
                            </button>
                        </div>

                        {/* Active Item */}
                        <div className="group relative cursor-pointer">
                            <div className="absolute inset-0 bg-primary/10 rounded-xl blur-sm opacity-100 transition-opacity"></div>
                            <div className="relative flex items-center gap-4 p-3 bg-white dark:bg-[#1c2b2a] border border-primary/50 rounded-xl transition-all hover:translate-x-1">
                                <div className="relative size-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-[#0f1717] flex items-center justify-center">
                                    <Trophy className="text-amber-600" size={24} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-text-main dark:text-white font-bold text-sm truncate">Nível Bronze</h3>
                                    <p className="text-primary text-xs font-medium">3 indicações</p>
                                </div>
                                <ChevronRight className="text-primary" size={20} />
                            </div>
                        </div>

                        {/* Inactive Item */}
                        <div className="group relative cursor-pointer">
                            <div className="absolute inset-0 bg-transparent group-hover:bg-primary/5 rounded-xl transition-all"></div>
                            <div className="relative flex items-center gap-4 p-3 border border-transparent group-hover:border-[#3b5453] rounded-xl transition-all">
                                <div className="relative size-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-[#0f1717] flex items-center justify-center">
                                    <Trophy className="text-gray-400" size={24} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-secondary-text group-hover:text-text-main dark:group-hover:text-white font-medium text-sm truncate transition-colors">Nível Prata</h3>
                                    <p className="text-secondary-text text-xs font-medium transition-colors">5 indicações</p>
                                </div>
                            </div>
                        </div>

                        {/* Inactive Item */}
                        <div className="group relative cursor-pointer">
                            <div className="absolute inset-0 bg-transparent group-hover:bg-primary/5 rounded-xl transition-all"></div>
                            <div className="relative flex items-center gap-4 p-3 border border-transparent group-hover:border-[#3b5453] rounded-xl transition-all">
                                <div className="relative size-12 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 dark:bg-[#0f1717] flex items-center justify-center">
                                    <Trophy className="text-yellow-500" size={24} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h3 className="text-secondary-text group-hover:text-text-main dark:group-hover:text-white font-medium text-sm truncate transition-colors">Nível Ouro</h3>
                                    <p className="text-secondary-text text-xs font-medium transition-colors">10 indicações</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.aside>

                {/* Main Content: Editor Form */}
                <motion.section
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                    transition={{ delay: 0.2 }}
                    className="flex-1 flex flex-col gap-6"
                >
                    {/* Editor Header */}
                    <div className="flex justify-between items-end border-b border-gray-200 dark:border-[#283938] pb-4">
                        <div>
                            <h2 className="text-text-main dark:text-white text-2xl font-bold">Editar Nível Bronze</h2>
                            <p className="text-secondary-text text-sm mt-1">Configure os detalhes visíveis para o paciente.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="inline-flex items-center rounded-md bg-green-400/10 px-2 py-1 text-xs font-medium text-green-600 dark:text-green-400 ring-1 ring-inset ring-green-400/20">Ativo</span>
                            <button className="text-secondary-text hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#283938]">
                                <Trash2 size={20} />
                            </button>
                        </div>
                    </div>

                    {/* Form Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Left Column: Inputs */}
                        <div className="flex flex-col gap-6">
                            {/* Basic Info */}
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-secondary-text" htmlFor="reward-name">Nome do Prêmio</label>
                                    <input className="block w-full rounded-xl border-0 bg-white dark:bg-[#1c2b2a] py-3 px-4 text-text-main dark:text-white shadow-sm ring-1 ring-inset ring-gray-200 dark:ring-[#3b5453] placeholder:text-secondary-text focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition-all" id="reward-name" placeholder="Ex: Clareamento a Laser" type="text" defaultValue="Limpeza VIP + Kit Home Care" />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <label className="block text-sm font-medium text-secondary-text" htmlFor="referrals">Indicações Necessárias</label>
                                        <span className="text-primary text-sm font-bold">3 Pacientes</span>
                                    </div>
                                    <div className="flex items-center gap-4 bg-white dark:bg-[#1c2b2a] p-4 rounded-xl ring-1 ring-inset ring-gray-200 dark:ring-[#3b5453]">
                                        <Users className="text-secondary-text" size={20} />
                                        <input className="w-full h-2 bg-gray-200 dark:bg-[#283938] rounded-lg appearance-none cursor-pointer accent-primary" id="referrals" max="50" min="1" type="range" defaultValue="3" />
                                        <input className="w-16 rounded-lg border-0 bg-gray-50 dark:bg-[#111818] py-1.5 px-2 text-text-main dark:text-white text-center ring-1 ring-inset ring-gray-200 dark:ring-[#3b5453] focus:ring-primary sm:text-sm" type="number" defaultValue="3" />
                                    </div>
                                    <p className="text-xs text-secondary-text">Número de pacientes que precisam iniciar tratamento para liberar este prêmio.</p>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-secondary-text" htmlFor="description">Descrição Detalhada</label>
                                <textarea className="block w-full rounded-xl border-0 bg-white dark:bg-[#1c2b2a] py-3 px-4 text-text-main dark:text-white shadow-sm ring-1 ring-inset ring-gray-200 dark:ring-[#3b5453] placeholder:text-secondary-text focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 resize-none transition-all" id="description" placeholder="Descreva os benefícios e regras deste prêmio..." rows={5} defaultValue="Profilaxia completa com jato de bicarbonato, aplicação de flúor e um kit exclusivo com escova suíça e fio dental."></textarea>
                                <div className="flex gap-2">
                                    <button className="text-xs font-medium text-primary hover:text-blue-600 bg-primary/10 px-3 py-1 rounded-full transition-colors">Gerar com IA</button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Image & Preview */}
                        <div className="flex flex-col gap-6">
                            {/* Image Upload */}
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-secondary-text">Foto do Prêmio</label>
                                <div className="relative flex justify-center rounded-2xl border border-dashed border-gray-300 dark:border-[#3b5453] px-6 py-10 hover:bg-gray-50 dark:hover:bg-[#1c2b2a] transition-colors group cursor-pointer bg-white dark:bg-[#162221]">
                                    <div className="text-center">
                                        <div className="mx-auto size-12 rounded-full bg-gray-100 dark:bg-[#283938] flex items-center justify-center group-hover:scale-110 transition-transform text-secondary-text group-hover:text-text-main dark:group-hover:text-white">
                                            <ImageIcon size={24} />
                                        </div>
                                        <div className="mt-4 flex flex-col text-sm leading-6 text-secondary-text">
                                            <label className="relative cursor-pointer rounded-md font-semibold text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 hover:text-blue-600" htmlFor="file-upload">
                                                <span>Carregar arquivo</span>
                                                <input className="sr-only" id="file-upload" name="file-upload" type="file" />
                                            </label>
                                            <p className="pl-1">ou arraste e solte</p>
                                        </div>
                                        <p className="text-xs leading-5 text-secondary-text">PNG, JPG, GIF até 10MB</p>
                                    </div>
                                </div>
                            </div>

                            {/* Preview Card */}
                            <div className="mt-2">
                                <label className="block text-sm font-medium text-secondary-text mb-3">Pré-visualização (Visão do Paciente)</label>
                                {/* This is the card the patient would see */}
                                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1c2b2a] to-[#111818] border border-[#283938] shadow-2xl max-w-sm mx-auto lg:mx-0 group">
                                    {/* Background Image with Overlay */}
                                    <div className="h-48 w-full bg-gray-800 relative flex items-center justify-center">
                                        <Gift size={48} className="text-white/20" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#111818] to-transparent opacity-90"></div>
                                        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1">
                                            <Lock size={14} className="text-primary" />
                                            Nível Bronze
                                        </div>
                                    </div>
                                    {/* Content */}
                                    <div className="relative p-5 -mt-12">
                                        <div className="bg-white/10 backdrop-blur-md border border-white/5 p-4 rounded-xl mb-4 shadow-lg">
                                            <h4 className="text-white text-lg font-bold leading-tight mb-1">Limpeza VIP + Kit</h4>
                                            <p className="text-gray-400 text-xs mb-3 line-clamp-2">Profilaxia completa com jato de bicarbonato, aplicação de flúor e um kit exclusivo.</p>
                                            {/* Progress Bar Simulation */}
                                            <div className="space-y-1.5">
                                                <div className="flex justify-between text-xs font-medium">
                                                    <span className="text-primary">3/3 Indicações</span>
                                                    <span className="text-white">Conquistado!</span>
                                                </div>
                                                <div className="h-2 w-full bg-[#283938] rounded-full overflow-hidden">
                                                    <div className="h-full bg-primary w-full rounded-full shadow-[0_0_10px_#11d4ce]"></div>
                                                </div>
                                            </div>
                                        </div>
                                        <button className="w-full py-3 bg-white text-[#111818] font-bold rounded-xl text-sm hover:bg-gray-100 transition-colors shadow-lg">
                                            Resgatar Prêmio
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.section>
            </main>
        </div>
    );
}
