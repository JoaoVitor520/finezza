"use client";

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { motion } from 'framer-motion';
import {
    CloudUpload,
    Folder,
    Image as ImageIcon,
    FileText,
    Share2,
    Search,
    Filter,
    MoreVertical,
    File
} from 'lucide-react';

export default function DocumentsPage() {
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white h-screen overflow-hidden flex">
            <Sidebar />

            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto">
                    <div className="max-w-[1200px] mx-auto p-6 md:p-8 flex flex-col gap-8">
                        {/* Page Heading */}
                        <motion.header
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                            className="flex flex-col md:flex-row md:items-end justify-between gap-4"
                        >
                            <div className="flex flex-col gap-2">
                                <h1 className="text-text-main dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em]">Gestão de Documentos</h1>
                                <p className="text-secondary-text text-base font-normal leading-normal max-w-xl">Centralize exames, laudos e contratos dos seus pacientes com segurança.</p>
                            </div>
                            <button className="flex items-center gap-2 bg-primary hover:bg-[#0ebcb7] text-[#052e2c] px-5 py-3 rounded-xl font-bold text-sm transition-all shadow-[0_0_20px_rgba(17,212,206,0.2)]">
                                <CloudUpload size={20} />
                                <span>Novo Upload</span>
                            </button>
                        </motion.header>

                        {/* Stats Cards */}
                        <motion.section
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                            transition={{ delay: 0.1 }}
                            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                        >
                            <div className="flex flex-col gap-2 rounded-xl p-5 border border-[#3b5453] bg-white dark:bg-[#1c2b2a]/50 backdrop-blur-sm shadow-sm">
                                <div className="flex items-center justify-between">
                                    <p className="text-secondary-text text-sm font-medium">Total de Arquivos</p>
                                    <Folder className="text-primary" size={20} />
                                </div>
                                <div className="flex items-end gap-2">
                                    <p className="text-text-main dark:text-white text-2xl font-bold leading-tight">1,248</p>
                                    <p className="text-[#0bda50] text-xs font-bold mb-1">+12%</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 rounded-xl p-5 border border-[#3b5453] bg-white dark:bg-[#1c2b2a]/50 backdrop-blur-sm shadow-sm">
                                <div className="flex items-center justify-between">
                                    <p className="text-secondary-text text-sm font-medium">Exames de Imagem</p>
                                    <ImageIcon className="text-primary" size={20} />
                                </div>
                                <div className="flex items-end gap-2">
                                    <p className="text-text-main dark:text-white text-2xl font-bold leading-tight">850</p>
                                    <p className="text-[#0bda50] text-xs font-bold mb-1">+5%</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 rounded-xl p-5 border border-[#3b5453] bg-white dark:bg-[#1c2b2a]/50 backdrop-blur-sm shadow-sm">
                                <div className="flex items-center justify-between">
                                    <p className="text-secondary-text text-sm font-medium">Laudos & Planos</p>
                                    <FileText className="text-primary" size={20} />
                                </div>
                                <div className="flex items-end gap-2">
                                    <p className="text-text-main dark:text-white text-2xl font-bold leading-tight">320</p>
                                    <p className="text-[#0bda50] text-xs font-bold mb-1">+8%</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-2 rounded-xl p-5 border border-[#3b5453] bg-white dark:bg-[#1c2b2a]/50 backdrop-blur-sm shadow-sm">
                                <div className="flex items-center justify-between">
                                    <p className="text-secondary-text text-sm font-medium">Compartilhados</p>
                                    <Share2 className="text-primary" size={20} />
                                </div>
                                <div className="flex items-end gap-2">
                                    <p className="text-text-main dark:text-white text-2xl font-bold leading-tight">98%</p>
                                    <p className="text-[#0bda50] text-xs font-bold mb-1">+2%</p>
                                </div>
                            </div>
                        </motion.section>

                        {/* Search & Filters */}
                        <motion.section
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                            transition={{ delay: 0.2 }}
                            className="flex flex-col md:flex-row justify-between gap-4"
                        >
                            <div className="flex-1 max-w-2xl">
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Search className="text-secondary-text group-focus-within:text-primary transition-colors" size={20} />
                                    </div>
                                    <input className="block w-full pl-12 pr-4 py-3.5 bg-white dark:bg-[#283938] border border-gray-200 dark:border-none rounded-xl text-text-main dark:text-white placeholder-secondary-text focus:ring-2 focus:ring-primary/50 focus:bg-gray-50 dark:focus:bg-[#1c2b2a] transition-all text-sm font-medium" placeholder="Buscar por nome do paciente, tipo de documento ou data..." type="text" />
                                </div>
                            </div>
                            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                                <button className="whitespace-nowrap px-4 py-2 rounded-lg bg-primary/20 text-primary text-sm font-bold border border-primary/30 hover:bg-primary/30 transition-all">
                                    Todos
                                </button>
                                <button className="whitespace-nowrap px-4 py-2 rounded-lg bg-white dark:bg-[#283938] text-secondary-text text-sm font-medium border border-gray-200 dark:border-transparent hover:border-[#3b5453] hover:text-text-main dark:hover:text-white transition-all">
                                    Exames
                                </button>
                                <button className="whitespace-nowrap px-4 py-2 rounded-lg bg-white dark:bg-[#283938] text-secondary-text text-sm font-medium border border-gray-200 dark:border-transparent hover:border-[#3b5453] hover:text-text-main dark:hover:text-white transition-all">
                                    Laudos
                                </button>
                                <button className="whitespace-nowrap px-4 py-2 rounded-lg bg-white dark:bg-[#283938] text-secondary-text text-sm font-medium border border-gray-200 dark:border-transparent hover:border-[#3b5453] hover:text-text-main dark:hover:text-white transition-all">
                                    Contratos
                                </button>
                                <button className="whitespace-nowrap w-10 h-10 flex items-center justify-center rounded-lg bg-white dark:bg-[#283938] text-secondary-text hover:text-text-main dark:hover:text-white transition-all border border-gray-200 dark:border-transparent">
                                    <Filter size={20} />
                                </button>
                            </div>
                        </motion.section>

                        {/* Document Grid */}
                        <motion.section
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                            transition={{ delay: 0.3 }}
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-text-main dark:text-white text-lg font-bold">Recentes</h2>
                                <button className="text-primary text-sm font-bold hover:underline">Ver todos</button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {/* Document Card 1 */}
                                <div className="group relative flex flex-col gap-4 p-4 rounded-xl bg-white dark:bg-[#1c2b2a] border border-gray-200 dark:border-[#283938] hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
                                    <div className="flex items-start justify-between">
                                        <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-[#283938] flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                            <ImageIcon size={20} />
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="px-2 py-1 rounded bg-[#0bda50]/10 text-[#0bda50] text-[10px] font-bold uppercase tracking-wider">Disponível</span>
                                            <button className="text-secondary-text hover:text-text-main dark:hover:text-white">
                                                <MoreVertical size={20} />
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-text-main dark:text-white text-base font-bold truncate">Raio-X Panorâmico</h3>
                                        <p className="text-secondary-text text-sm">João Silva • 12 Out, 2023</p>
                                    </div>
                                    <div className="h-32 w-full rounded-lg bg-gray-200 dark:bg-[#283938] flex items-center justify-center relative overflow-hidden group-hover:bg-gray-300 dark:group-hover:bg-[#2d403f] transition-colors">
                                        <ImageIcon size={40} className="text-secondary-text/50" />
                                    </div>
                                </div>

                                {/* Document Card 2 */}
                                <div className="group relative flex flex-col gap-4 p-4 rounded-xl bg-white dark:bg-[#1c2b2a] border border-gray-200 dark:border-[#283938] hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
                                    <div className="flex items-start justify-between">
                                        <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-[#283938] flex items-center justify-center text-[#ff9f43] group-hover:scale-110 transition-transform">
                                            <FileText size={20} />
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="px-2 py-1 rounded bg-gray-100 dark:bg-[#283938] text-secondary-text text-[10px] font-bold uppercase tracking-wider">Privado</span>
                                            <button className="text-secondary-text hover:text-text-main dark:hover:text-white">
                                                <MoreVertical size={20} />
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-text-main dark:text-white text-base font-bold truncate">Plano de Tratamento</h3>
                                        <p className="text-secondary-text text-sm">Maria Garcia • 10 Out, 2023</p>
                                    </div>
                                    <div className="h-32 w-full rounded-lg bg-gray-200 dark:bg-[#283938] flex items-center justify-center relative overflow-hidden group-hover:bg-gray-300 dark:group-hover:bg-[#2d403f] transition-colors">
                                        <FileText size={40} className="text-secondary-text/50" />
                                    </div>
                                </div>

                                {/* Document Card 3 */}
                                <div className="group relative flex flex-col gap-4 p-4 rounded-xl bg-white dark:bg-[#1c2b2a] border border-gray-200 dark:border-[#283938] hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
                                    <div className="flex items-start justify-between">
                                        <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-[#283938] flex items-center justify-center text-[#54a0ff] group-hover:scale-110 transition-transform">
                                            <File size={20} />
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="px-2 py-1 rounded bg-[#0bda50]/10 text-[#0bda50] text-[10px] font-bold uppercase tracking-wider">Assinado</span>
                                            <button className="text-secondary-text hover:text-text-main dark:hover:text-white">
                                                <MoreVertical size={20} />
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-text-main dark:text-white text-base font-bold truncate">Contrato Invisalign</h3>
                                        <p className="text-secondary-text text-sm">Julia Roberts • 08 Out, 2023</p>
                                    </div>
                                    <div className="h-32 w-full rounded-lg bg-gray-200 dark:bg-[#283938] flex items-center justify-center relative overflow-hidden group-hover:bg-gray-300 dark:group-hover:bg-[#2d403f] transition-colors">
                                        <File size={40} className="text-secondary-text/50" />
                                    </div>
                                </div>

                                {/* Document Card 4 */}
                                <div className="group relative flex flex-col gap-4 p-4 rounded-xl bg-white dark:bg-[#1c2b2a] border border-gray-200 dark:border-[#283938] hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
                                    <div className="flex items-start justify-between">
                                        <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-[#283938] flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                            <ImageIcon size={20} />
                                        </div>
                                        <div className="flex gap-2">
                                            <span className="px-2 py-1 rounded bg-[#0bda50]/10 text-[#0bda50] text-[10px] font-bold uppercase tracking-wider">Disponível</span>
                                            <button className="text-secondary-text hover:text-text-main dark:hover:text-white">
                                                <MoreVertical size={20} />
                                            </button>
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-text-main dark:text-white text-base font-bold truncate">Tomografia 3D</h3>
                                        <p className="text-secondary-text text-sm">Carlos Mendes • 05 Out, 2023</p>
                                    </div>
                                    <div className="h-32 w-full rounded-lg bg-gray-200 dark:bg-[#283938] flex items-center justify-center relative overflow-hidden group-hover:bg-gray-300 dark:group-hover:bg-[#2d403f] transition-colors">
                                        <ImageIcon size={40} className="text-secondary-text/50" />
                                    </div>
                                </div>
                            </div>
                        </motion.section>

                        {/* Drag & Drop Upload Area */}
                        <motion.section
                            initial="hidden"
                            animate="visible"
                            variants={fadeIn}
                            transition={{ delay: 0.4 }}
                            className="mt-4"
                        >
                            <div className="flex flex-col items-center gap-6 rounded-xl border-2 border-dashed border-[#3b5453] bg-white dark:bg-[#1c2b2a]/30 hover:bg-gray-50 dark:hover:bg-[#1c2b2a]/50 transition-colors px-6 py-14 group cursor-pointer">
                                <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-[#283938] flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-black/20">
                                    <CloudUpload className="text-primary" size={32} />
                                </div>
                                <div className="flex max-w-[480px] flex-col items-center gap-2">
                                    <p className="text-text-main dark:text-white text-lg font-bold leading-tight tracking-[-0.015em] text-center">Upload de Arquivos</p>
                                    <p className="text-secondary-text text-sm font-normal leading-normal text-center">Arraste e solte arquivos aqui (PDF, JPEG, DICOM) ou clique para selecionar.</p>
                                </div>
                                <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 px-6 bg-white dark:bg-[#283938] hover:bg-gray-100 dark:hover:bg-[#3b5453] transition-colors text-text-main dark:text-white text-sm font-bold leading-normal tracking-[0.015em] border border-gray-200 dark:border-[#3b5453]">
                                    <span className="truncate">Selecionar Arquivos</span>
                                </button>
                            </div>
                        </motion.section>
                    </div>
                </div>
            </main>
        </div>
    );
}
