"use client";

import React, { useState } from 'react';
import {
    Search,
    Plus,
    MoreVertical,
    Mail,
    Phone,
    Edit,
    Trash2,
    X,
    Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '@/context/AppContext';

export default function DentistsPage() {
    const { dentists, addDentist } = useApp();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newDentist, setNewDentist] = useState({
        name: '',
        specialty: '',
        cro: '',
        email: '',
        phone: '',
        status: 'Ativo'
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewDentist(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addDentist({ ...newDentist, avatar: null });
        setIsModalOpen(false);
        setNewDentist({ name: '', specialty: '', cro: '', email: '', phone: '', status: 'Ativo' });
    };

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden relative">
            {/* Header */}
            <header className="flex items-center justify-between px-8 py-6 border-b border-slate-200 dark:border-slate-800/60 bg-surface-light/80 dark:bg-background-dark/80 backdrop-blur-md z-10">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Gestão de Dentistas</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">Gerencie a equipe clínica e suas permissões.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-5 py-2.5 rounded-xl font-bold shadow-lg shadow-primary/25 transition-all active:scale-95"
                >
                    <Plus size={20} />
                    <span>Adicionar Dentista</span>
                </button>
            </header>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-8">
                <div className="max-w-7xl mx-auto flex flex-col gap-6">
                    {/* Filters */}
                    <div className="flex items-center justify-between gap-4 bg-white dark:bg-surface-dark p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60 shadow-sm">
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                placeholder="Buscar por nome, especialidade ou CRO..."
                                type="text"
                            />
                        </div>
                        <div className="flex gap-2">
                            <select className="bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl text-sm px-4 py-2 outline-none focus:ring-2 focus:ring-primary/20">
                                <option>Todos os Status</option>
                                <option>Ativo</option>
                                <option>Férias</option>
                                <option>Inativo</option>
                            </select>
                        </div>
                    </div>

                    {/* Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {dentists.map((dentist) => (
                            <div key={dentist.id} className="group bg-white dark:bg-surface-dark rounded-2xl p-6 border border-slate-100 dark:border-slate-800/60 shadow-card hover:shadow-glow transition-all duration-300 relative overflow-hidden">
                                <div className="absolute top-4 right-4">
                                    <button className="text-slate-400 hover:text-primary transition-colors">
                                        <MoreVertical size={20} />
                                    </button>
                                </div>
                                <div className="flex flex-col items-center text-center gap-4">
                                    <div className="relative">
                                        {dentist.avatar ? (
                                            <img src={dentist.avatar} alt={dentist.name} className="size-24 rounded-full object-cover border-4 border-slate-50 dark:border-background-dark shadow-md" />
                                        ) : (
                                            <div className="size-24 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl font-bold border-4 border-slate-50 dark:border-background-dark shadow-md">
                                                {dentist.name.charAt(4)}
                                            </div>
                                        )}
                                        <span className={`absolute bottom-1 right-1 size-4 rounded-full border-2 border-white dark:border-surface-dark ${dentist.status === 'Ativo' ? 'bg-green-500' : 'bg-amber-500'}`}></span>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">{dentist.name}</h3>
                                        <p className="text-primary font-medium text-sm">{dentist.specialty}</p>
                                        <p className="text-slate-400 text-xs mt-1">CRO: {dentist.cro}</p>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-3">
                                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-background-dark/50 p-2.5 rounded-xl">
                                        <Mail size={16} className="text-slate-400" />
                                        <span className="truncate">{dentist.email}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-background-dark/50 p-2.5 rounded-xl">
                                        <Phone size={16} className="text-slate-400" />
                                        <span>{dentist.phone}</span>
                                    </div>
                                </div>

                                <div className="mt-6 flex gap-2">
                                    <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                        <Edit size={16} />
                                        Editar
                                    </button>
                                    <button className="flex items-center justify-center p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors">
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Add Dentist Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-surface-dark w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden"
                        >
                            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Adicionar Novo Dentista</h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                                    <X size={24} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-6 space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Nome Completo</label>
                                    <input
                                        required
                                        name="name"
                                        value={newDentist.name}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                                        placeholder="Ex: Dr. João Silva"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Especialidade</label>
                                        <select
                                            required
                                            name="specialty"
                                            value={newDentist.specialty}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                                        >
                                            <option value="">Selecione...</option>
                                            <option value="Ortodontia">Ortodontia</option>
                                            <option value="Implantodontia">Implantodontia</option>
                                            <option value="Estética">Estética</option>
                                            <option value="Clínico Geral">Clínico Geral</option>
                                            <option value="Endodontia">Endodontia</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">CRO</label>
                                        <input
                                            required
                                            name="cro"
                                            value={newDentist.cro}
                                            onChange={handleInputChange}
                                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                                            placeholder="Ex: 12345-SP"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email</label>
                                    <input
                                        required
                                        type="email"
                                        name="email"
                                        value={newDentist.email}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                                        placeholder="email@exemplo.com"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Telefone</label>
                                    <input
                                        required
                                        name="phone"
                                        value={newDentist.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                                        placeholder="(00) 00000-0000"
                                    />
                                </div>
                                <div className="pt-4 flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary-dark text-white font-bold shadow-lg shadow-primary/25 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Check size={20} />
                                        Salvar Dentista
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
