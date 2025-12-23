"use client";

import React from 'react';
import {
    Search,
    Bell,
    Settings,
    TrendingUp,
    TrendingDown,
    DollarSign,
    UserPlus,
    CreditCard,
    Receipt,
    PlusCircle,
    MoreVertical,
    Filter,
    Download
} from 'lucide-react';

export default function ManagerDashboard() {
    return (
        <>
            {/* Header */}
            <header className="flex items-center justify-between px-8 py-5 border-b border-slate-200 dark:border-slate-800/60 bg-surface-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10 sticky top-0">
                <div className="flex flex-col">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Bem-vindo, Gestor</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Resumo de performance · Outubro 2023</p>
                </div>
                <div className="flex items-center gap-6">
                    {/* Search */}
                    <div className="hidden md:flex items-center bg-slate-100 dark:bg-surface-dark rounded-full px-4 py-2.5 border border-slate-200 dark:border-slate-700/50 focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/20 transition-all w-64">
                        <Search className="text-slate-400" size={20} />
                        <input className="bg-transparent border-none outline-none text-sm ml-2 w-full text-slate-700 dark:text-slate-200 placeholder-slate-400 focus:ring-0 p-0" placeholder="Buscar pacientes, prontuários..." type="text" />
                    </div>
                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        <button className="size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-surface-dark text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors relative">
                            <Bell size={20} />
                            <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-surface-light dark:border-surface-dark"></span>
                        </button>
                        <button className="size-10 flex items-center justify-center rounded-full bg-slate-100 dark:bg-surface-dark text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            <Settings size={20} />
                        </button>
                        <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-1"></div>
                        <div className="size-10 rounded-full bg-cover bg-center border-2 border-primary/30 cursor-pointer" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB668JWseLJ3d-OyhB7XcNHRrs9QNVlpSnsOLCKgoXMGVMySZ7gSfEvyyYSWrK5_zjgqzFJfHAXe6vLr4XfmK6A560bDPfLjncQBFtQDqDEEM6vwhcx6duZgLtVU1OdsJ-D-BBZfOlBGyPl-hu3qrB-IdwclFfEOKS1bKDOOAElpU8feM4jVXM9wsZUF1vsH5tKS8-YSi8MejE34r1WxRlWSzIhnvtdJ9nMDPbYTNarQDWfTiN5CrufCZIvXMPB_LK71z4BSk5pYQ")' }}></div>
                    </div>
                </div>
            </header>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-8 scroll-smooth">
                <div className="max-w-7xl mx-auto space-y-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {/* Stat Card 1 */}
                        <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark p-6 shadow-card hover:shadow-glow transition-all duration-300 border border-slate-100 dark:border-slate-800/60">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 size-24 rounded-full bg-primary/5 dark:bg-primary/5 blur-2xl group-hover:bg-primary/10 transition-colors"></div>
                            <div className="flex flex-col gap-4 relative z-10">
                                <div className="flex items-center justify-between">
                                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                                        <DollarSign size={24} />
                                    </div>
                                    <span className="flex items-center text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                                        <TrendingUp size={14} className="mr-1" />
                                        +12%
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Faturamento Mensal</p>
                                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">R$ 145.000</h3>
                                </div>
                            </div>
                        </div>
                        {/* Stat Card 2 */}
                        <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark p-6 shadow-card hover:shadow-glow transition-all duration-300 border border-slate-100 dark:border-slate-800/60">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 size-24 rounded-full bg-blue-500/5 blur-2xl"></div>
                            <div className="flex flex-col gap-4 relative z-10">
                                <div className="flex items-center justify-between">
                                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500">
                                        <UserPlus size={24} />
                                    </div>
                                    <span className="flex items-center text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                                        <TrendingUp size={14} className="mr-1" />
                                        +5%
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Novos Pacientes</p>
                                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">32</h3>
                                </div>
                            </div>
                        </div>
                        {/* Stat Card 3 */}
                        <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark p-6 shadow-card hover:shadow-glow transition-all duration-300 border border-slate-100 dark:border-slate-800/60">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 size-24 rounded-full bg-rose-500/5 blur-2xl"></div>
                            <div className="flex flex-col gap-4 relative z-10">
                                <div className="flex items-center justify-between">
                                    <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500">
                                        <CreditCard size={24} />
                                    </div>
                                    <span className="flex items-center text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                                        <TrendingDown size={14} className="mr-1" />
                                        -2%
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Despesas Mensais</p>
                                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">R$ 42.000</h3>
                                </div>
                            </div>
                        </div>
                        {/* Stat Card 4 */}
                        <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-surface-dark p-6 shadow-card hover:shadow-glow transition-all duration-300 border border-slate-100 dark:border-slate-800/60">
                            <div className="absolute top-0 right-0 -mt-4 -mr-4 size-24 rounded-full bg-amber-500/5 blur-2xl"></div>
                            <div className="flex flex-col gap-4 relative z-10">
                                <div className="flex items-center justify-between">
                                    <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
                                        <Receipt size={24} />
                                    </div>
                                    <span className="flex items-center text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
                                        <TrendingUp size={14} className="mr-1" />
                                        +1%
                                    </span>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Ticket Médio</p>
                                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">R$ 4.530</h3>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Charts & Recent Activity Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Chart */}
                        <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-surface-dark p-6 shadow-card border border-slate-100 dark:border-slate-800/60 flex flex-col">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Fluxo de Caixa</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Receitas vs Despesas (Últimos 6 meses)</p>
                                </div>
                                <div className="flex bg-slate-100 dark:bg-background-dark rounded-lg p-1">
                                    <button className="px-3 py-1 text-xs font-semibold rounded-md bg-white dark:bg-surface-dark shadow-sm text-slate-900 dark:text-white">Mensal</button>
                                    <button className="px-3 py-1 text-xs font-medium rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">Anual</button>
                                </div>
                            </div>
                            {/* Custom Chart SVG */}
                            <div className="relative w-full h-64 mt-auto">
                                <svg className="w-full h-full overflow-visible" viewBox="0 0 800 300">
                                    {/* Grid lines */}
                                    <line className="text-slate-200 dark:text-slate-700" stroke="currentColor" strokeWidth="1" x1="0" x2="800" y1="250" y2="250"></line>
                                    <line className="text-slate-200 dark:text-slate-700" opacity="0.5" stroke="currentColor" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="800" y1="190" y2="190"></line>
                                    <line className="text-slate-200 dark:text-slate-700" opacity="0.5" stroke="currentColor" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="800" y1="130" y2="130"></line>
                                    <line className="text-slate-200 dark:text-slate-700" opacity="0.5" stroke="currentColor" strokeDasharray="4 4" strokeWidth="1" x1="0" x2="800" y1="70" y2="70"></line>
                                    {/* Gradient Defs */}
                                    <defs>
                                        <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                            <stop offset="0%" stopColor="#11d4ce" stopOpacity="0.2"></stop>
                                            <stop offset="100%" stopColor="#11d4ce" stopOpacity="0"></stop>
                                        </linearGradient>
                                    </defs>
                                    {/* Area Path (Income) */}
                                    <path d="M0,200 C100,180 150,100 250,120 C350,140 400,60 500,80 C600,100 650,40 800,60 V250 H0 Z" fill="url(#chartGradient)"></path>
                                    {/* Line Path (Income) */}
                                    <path d="M0,200 C100,180 150,100 250,120 C350,140 400,60 500,80 C600,100 650,40 800,60" fill="none" stroke="#11d4ce" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3"></path>
                                    {/* Line Path (Expenses) */}
                                    <path d="M0,230 C100,240 150,200 250,210 C350,220 400,180 500,190 C600,200 650,160 800,170" fill="none" stroke="#fb7185" strokeDasharray="5 5" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path>
                                    {/* Tooltip Indicator (Fake) */}
                                    <circle className="dark:stroke-surface-dark" cx="500" cy="80" fill="#11d4ce" r="6" stroke="white" strokeWidth="2"></circle>
                                    <g transform="translate(460, 20)">
                                        <rect className="dark:fill-slate-700" fill="#1e293b" height="30" rx="6" width="80"></rect>
                                        <text fill="white" fontSize="12" fontWeight="bold" textAnchor="middle" x="40" y="20">R$ 180k</text>
                                        <path className="dark:fill-slate-700" d="M40,30 L35,35 L45,35 Z" fill="#1e293b"></path>
                                    </g>
                                </svg>
                            </div>
                            {/* X Axis Labels */}
                            <div className="flex justify-between mt-4 text-xs font-medium text-slate-400 px-2">
                                <span>Mai</span>
                                <span>Jun</span>
                                <span>Jul</span>
                                <span>Ago</span>
                                <span>Set</span>
                                <span>Out</span>
                            </div>
                        </div>

                        {/* Sidebar Actions & Lists */}
                        <div className="flex flex-col gap-6">
                            {/* Quick Action Card */}
                            <div className="rounded-2xl bg-gradient-to-br from-primary to-[#0aa7a3] p-6 shadow-lg text-white relative overflow-hidden">
                                <div className="absolute -right-10 -top-10 size-40 bg-white/10 rounded-full blur-2xl"></div>
                                <div className="relative z-10">
                                    <h3 className="text-lg font-bold mb-2">Nova Consulta</h3>
                                    <p className="text-white/80 text-sm mb-6">Agende um novo paciente rapidamente.</p>
                                    <button className="w-full py-3 bg-white text-primary-dark font-bold rounded-xl shadow-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                                        <PlusCircle size={20} />
                                        Agendar Agora
                                    </button>
                                </div>
                            </div>
                            {/* Appointments List */}
                            <div className="flex-1 rounded-2xl bg-white dark:bg-surface-dark p-6 shadow-card border border-slate-100 dark:border-slate-800/60">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Hoje</h3>
                                    <a className="text-xs font-bold text-primary hover:text-primary-dark uppercase tracking-wider" href="#">Ver tudo</a>
                                </div>
                                <div className="flex flex-col gap-4">
                                    {/* Item 1 */}
                                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-background-dark/50 transition-colors cursor-pointer group">
                                        <div className="relative">
                                            <div className="size-12 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCr7OUwWiytZGyvRhMXDf4-8ihzhb4WzRZvHx18CBOoee9NO-n_DCJdXlXs9CF3ApxL2iU8AO9o0ZcysuBIGGupKYFQFp09GVi_ikrwvYSBmbn4bI8ZnTARB1dru7whktuU-zt4Q2tzzU0vgBrTiKjdrJ2vRK_5sGHQ2apT1_5c_Z11FkVQetqu-lyziDyzjZ05N4L4oBiK9-ApGtwHtBma7RBkBmCbh1QUzggBI6w9eYORz6IujTiSN3UqAb_ypb_YPaPxwqnwCA")' }}></div>
                                            <div className="absolute bottom-0 right-0 size-3 bg-green-500 border-2 border-white dark:border-surface-dark rounded-full"></div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">Amanda Costa</h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Limpeza e Clareamento</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">14:00</p>
                                            <p className="text-[10px] font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded">Confirmado</p>
                                        </div>
                                    </div>
                                    {/* Item 2 */}
                                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-background-dark/50 transition-colors cursor-pointer group">
                                        <div className="relative">
                                            <div className="size-12 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC9gn1VcxkgqjQrTNgmx7cvdjoytq6PSJbBcIAYYjX-1qCvn-9KBP9nLE7BolD8zdCoBXc6KSHi2OVCsKhDeqvkal3Ta5V3IBsLQqKgSYE29roQ-RQUwLKPC_LWE_L-FytSVuovrSbjZiPVicqGnIO8EJZV_Cy4bPMBw0daJP0ZbE1nLb-Ef5gwEvymAzNTBrz1QjAcTgFS_IcCwuAufE2ZOvh8NK9d41wy65_x6RXLles5p_qp5UW18S8xAMdl-Z6xedEQDv7c5A")' }}></div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">Roberto Souza</h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Implante Dentário</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">15:30</p>
                                            <p className="text-[10px] font-semibold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded">Pendente</p>
                                        </div>
                                    </div>
                                    {/* Item 3 */}
                                    <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-background-dark/50 transition-colors cursor-pointer group">
                                        <div className="relative">
                                            <div className="size-12 rounded-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBbJqdM2VNQrVvqNBrG3lksTjP3LG-I8r3t8B2JJjDLLTl0qY6qiqgDU4zUAClNVANVztU2sWwDpmeVnhEPzHmymeHzqrfbTYncoqSKmIyZ0f2zjvXksImE6jTddfJGjqnxFtC_bKjQP_gR0ADOs2C4ZvITlZfUhL8wSS_zIPT9p1LKquh84Osn_fTSQfl6dxd_4lOU6CxtTaxDn9QJNHysUNSeoy04baAdJN2WV7cHahPERSNFrZ2WPtp2n_b9A9iRk1AshpfQSg")' }}></div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">Julia Menezes</h4>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">Manutenção Ortodôntica</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold text-slate-900 dark:text-white">16:45</p>
                                            <p className="text-[10px] font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded">Confirmado</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section: Detailed Table */}
                    <div className="rounded-2xl bg-white dark:bg-surface-dark p-6 shadow-card border border-slate-100 dark:border-slate-800/60">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Procedimentos Recentes</h3>
                            <div className="flex items-center gap-2">
                                <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-background-dark text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                    <Filter size={16} />
                                    Filtrar
                                </button>
                                <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-background-dark text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                    <Download size={16} />
                                    Exportar
                                </button>
                            </div>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-100 dark:border-slate-700/50 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
                                        <th className="pb-3 pl-2">Paciente</th>
                                        <th className="pb-3">Procedimento</th>
                                        <th className="pb-3">Dentista</th>
                                        <th className="pb-3">Data</th>
                                        <th className="pb-3">Valor</th>
                                        <th className="pb-3">Status</th>
                                        <th className="pb-3 text-right pr-2">Ações</th>
                                    </tr>
                                </thead>
                                <tbody className="text-sm">
                                    {/* Row 1 */}
                                    <tr className="group hover:bg-slate-50 dark:hover:bg-background-dark/30 transition-colors border-b border-slate-50 dark:border-slate-800/30 last:border-0">
                                        <td className="py-4 pl-2">
                                            <div className="flex items-center gap-3">
                                                <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">CM</div>
                                                <span className="font-semibold text-slate-900 dark:text-white">Carlos Mendes</span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-slate-600 dark:text-slate-300">Invisalign Completo</td>
                                        <td className="py-4 text-slate-600 dark:text-slate-300">Dr. Silva</td>
                                        <td className="py-4 text-slate-500 dark:text-slate-400">24 Out, 2023</td>
                                        <td className="py-4 font-medium text-slate-900 dark:text-white">R$ 12.500</td>
                                        <td className="py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-600 dark:text-green-400">
                                                <span className="size-1.5 rounded-full bg-green-500"></span> Pago
                                            </span>
                                        </td>
                                        <td className="py-4 text-right pr-2">
                                            <button className="text-slate-400 hover:text-primary transition-colors">
                                                <MoreVertical size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                    {/* Row 2 */}
                                    <tr className="group hover:bg-slate-50 dark:hover:bg-background-dark/30 transition-colors border-b border-slate-50 dark:border-slate-800/30 last:border-0">
                                        <td className="py-4 pl-2">
                                            <div className="flex items-center gap-3">
                                                <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">LB</div>
                                                <span className="font-semibold text-slate-900 dark:text-white">Luana Braga</span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-slate-600 dark:text-slate-300">Lentes de Contato</td>
                                        <td className="py-4 text-slate-600 dark:text-slate-300">Dra. Paula</td>
                                        <td className="py-4 text-slate-500 dark:text-slate-400">23 Out, 2023</td>
                                        <td className="py-4 font-medium text-slate-900 dark:text-white">R$ 24.000</td>
                                        <td className="py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                                <span className="size-1.5 rounded-full bg-amber-500"></span> Parcial
                                            </span>
                                        </td>
                                        <td className="py-4 text-right pr-2">
                                            <button className="text-slate-400 hover:text-primary transition-colors">
                                                <MoreVertical size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                    {/* Row 3 */}
                                    <tr className="group hover:bg-slate-50 dark:hover:bg-background-dark/30 transition-colors border-b border-slate-50 dark:border-slate-800/30 last:border-0">
                                        <td className="py-4 pl-2">
                                            <div className="flex items-center gap-3">
                                                <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">RA</div>
                                                <span className="font-semibold text-slate-900 dark:text-white">Rafael Alves</span>
                                            </div>
                                        </td>
                                        <td className="py-4 text-slate-600 dark:text-slate-300">Exodontia Simples</td>
                                        <td className="py-4 text-slate-600 dark:text-slate-300">Dr. Silva</td>
                                        <td className="py-4 text-slate-500 dark:text-slate-400">22 Out, 2023</td>
                                        <td className="py-4 font-medium text-slate-900 dark:text-white">R$ 450</td>
                                        <td className="py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-600 dark:text-green-400">
                                                <span className="size-1.5 rounded-full bg-green-500"></span> Pago
                                            </span>
                                        </td>
                                        <td className="py-4 text-right pr-2">
                                            <button className="text-slate-400 hover:text-primary transition-colors">
                                                <MoreVertical size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
