"use client";

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { motion } from 'framer-motion';
import {
    Inbox,
    Clock,
    CheckCircle,
    Search,
    Filter,
    Calendar,
    Download,
    Eye,
    Upload,
    X,
    PlusCircle,
    TrendingUp,
    TrendingDown,
    MoreHorizontal,
    LayoutGrid,
    List
} from 'lucide-react';

export default function RequestsPage() {
    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white h-screen overflow-hidden flex">
            <Sidebar />

            <main className="flex-1 flex flex-col items-center py-8 px-6 lg:px-12 w-full overflow-x-hidden overflow-y-auto">
                <div className="w-full max-w-[1280px] flex flex-col gap-8">
                    {/* Breadcrumbs & Heading */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        className="flex flex-col gap-4"
                    >
                        <div className="flex items-center gap-2 text-sm text-secondary-text">
                            <a className="hover:text-primary transition-colors" href="/dashboard">Home</a>
                            <span className="font-medium text-text-main dark:text-gray-200">/ Painel de Documentos</span>
                        </div>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-extrabold text-text-main dark:text-white tracking-tight">Solicitações de Documentos</h1>
                                <p className="mt-2 text-secondary-text max-w-2xl text-lg">Gerencie e acompanhe o status dos documentos solicitados pelos seus pacientes de forma centralizada.</p>
                            </div>
                            <button className="group flex items-center justify-center gap-2 bg-primary hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 active:translate-y-0">
                                <PlusCircle size={20} className="group-hover:animate-pulse" />
                                <span>Nova Solicitação</span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Stats Cards */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        transition={{ delay: 0.1 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                    >
                        <div className="bg-white dark:bg-[#1a242f] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between h-32 relative overflow-hidden group hover:border-primary/50 transition-colors">
                            <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Inbox size={64} className="text-primary" />
                            </div>
                            <p className="text-secondary-text font-medium">Novos Pedidos</p>
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-bold text-text-main dark:text-white">12</span>
                                <span className="text-sm font-bold text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400 px-2 py-1 rounded-lg flex items-center gap-1">
                                    <TrendingUp size={14} /> +2 hoje
                                </span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1a242f] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between h-32 relative overflow-hidden group hover:border-primary/50 transition-colors">
                            <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <MoreHorizontal size={64} className="text-yellow-500" />
                            </div>
                            <p className="text-secondary-text font-medium">Em Análise</p>
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-bold text-text-main dark:text-white">5</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1a242f] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between h-32 relative overflow-hidden group hover:border-primary/50 transition-colors">
                            <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <Clock size={64} className="text-blue-500" />
                            </div>
                            <p className="text-secondary-text font-medium">Aguardando Cliente</p>
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-bold text-text-main dark:text-white">3</span>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-[#1a242f] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 flex flex-col justify-between h-32 relative overflow-hidden group hover:border-primary/50 transition-colors">
                            <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                <CheckCircle size={64} className="text-green-500" />
                            </div>
                            <p className="text-secondary-text font-medium">Concluídos</p>
                            <div className="flex items-end justify-between">
                                <span className="text-3xl font-bold text-text-main dark:text-white">34</span>
                                <span className="text-sm font-bold text-red-500 bg-red-100 dark:bg-red-900/30 dark:text-red-400 px-2 py-1 rounded-lg flex items-center gap-1">
                                    <TrendingDown size={14} /> -10%
                                </span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Toolbar & Filters */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        transition={{ delay: 0.2 }}
                        className="bg-white dark:bg-[#1a242f] p-4 rounded-xl border border-gray-200 dark:border-gray-700 flex flex-wrap items-center justify-between gap-4 shadow-sm"
                    >
                        <div className="flex items-center gap-3 overflow-x-auto pb-1 sm:pb-0 hide-scrollbar">
                            <div className="relative min-w-[200px]">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-text">
                                    <Search size={18} />
                                </span>
                                <input className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-800 focus:ring-1 focus:ring-primary focus:border-primary transition-all dark:text-white" placeholder="Filtrar por nome..." type="text" />
                            </div>
                            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-secondary-text hover:text-primary bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:text-white rounded-lg border border-transparent hover:border-gray-200 dark:hover:border-gray-600 transition-all whitespace-nowrap">
                                <Filter size={18} />
                                Status
                            </button>
                            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-secondary-text hover:text-primary bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:hover:text-white rounded-lg border border-transparent hover:border-gray-200 dark:hover:border-gray-600 transition-all whitespace-nowrap">
                                <Calendar size={18} />
                                Data
                            </button>
                        </div>
                        <div className="flex items-center gap-2 ml-auto">
                            <button className="p-2 text-secondary-text hover:text-primary transition-colors dark:text-gray-400 dark:hover:text-white" title="Visualização em Lista">
                                <List size={20} />
                            </button>
                            <button className="p-2 text-secondary-text hover:text-primary transition-colors dark:text-gray-400 dark:hover:text-white" title="Visualização em Grade">
                                <LayoutGrid size={20} />
                            </button>
                            <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>
                            <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors">
                                <Download size={18} />
                                <span className="hidden sm:inline">Exportar</span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Table Section */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        transition={{ delay: 0.3 }}
                        className="bg-white dark:bg-[#1a242f] rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden"
                    >
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead className="bg-gray-50 dark:bg-gray-800/50 text-secondary-text text-xs font-bold uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4 rounded-tl-lg">Paciente</th>
                                        <th className="px-6 py-4">Documento</th>
                                        <th className="px-6 py-4">Data Solicitada</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right rounded-tr-lg">Ações</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                                    {/* Row 1 */}
                                    <tr className="group hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="size-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold overflow-hidden">
                                                    AC
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-text-main dark:text-white">Ana Clara Souza</p>
                                                    <p className="text-xs text-secondary-text">ID #4092</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-medium text-text-main dark:text-gray-200">Raio-X Panorâmico</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-text">
                                            24 Out 2023
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border border-yellow-200 dark:border-yellow-900/50">
                                                <span className="size-1.5 rounded-full bg-yellow-500"></span>
                                                Em Análise
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 text-secondary-text hover:text-primary bg-transparent hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="Visualizar">
                                                    <Eye size={18} />
                                                </button>
                                                <button className="p-2 text-secondary-text hover:text-green-600 bg-transparent hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors" title="Aprovar/Upload">
                                                    <Upload size={18} />
                                                </button>
                                                <button className="p-2 text-secondary-text hover:text-red-600 bg-transparent hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title="Rejeitar">
                                                    <X size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                    {/* Row 2 */}
                                    <tr className="group hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="size-10 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold overflow-hidden">
                                                    CM
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-text-main dark:text-white">Carlos Mendes</p>
                                                    <p className="text-xs text-secondary-text">ID #4093</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-medium text-text-main dark:text-gray-200">Atestado Médico</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary-text">
                                            23 Out 2023
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border border-blue-200 dark:border-blue-900/50">
                                                <span className="size-1.5 rounded-full bg-blue-500"></span>
                                                Novo Pedido
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-2 text-secondary-text hover:text-primary bg-transparent hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors">
                                                    <Eye size={18} />
                                                </button>
                                                <button className="p-2 text-secondary-text hover:text-green-600 bg-transparent hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors">
                                                    <Upload size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </motion.div>
                </div>
            </main>
        </div>
    );
}
