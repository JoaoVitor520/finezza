"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Check,
    ChevronRight,
    ChevronLeft,
    Star
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/context/AppContext';

// Mock Data
const specialties = [
    { id: 1, name: 'Limpeza e Prevenção', icon: '✨', price: 'R$ 250' },
    { id: 2, name: 'Clareamento Dental', icon: '🦷', price: 'R$ 800' },
    { id: 3, name: 'Ortodontia (Aparelho)', icon: '😁', price: 'Avaliação' },
    { id: 4, name: 'Implantes', icon: '🔩', price: 'Avaliação' },
];

const timeSlots = [
    '09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'
];

export default function SchedulePage() {
    const router = useRouter();
    const { dentists, addAppointment } = useApp();
    const [step, setStep] = useState(1);
    const [selection, setSelection] = useState({
        specialty: null as any,
        dentist: null as any,
        date: '',
        time: '',
        patientName: '',
        patientPhone: ''
    });

    const nextStep = () => setStep(s => s + 1);
    const prevStep = () => setStep(s => s - 1);

    const handleConfirm = () => {
        if (selection.dentist && selection.specialty) {
            addAppointment({
                patientName: selection.patientName,
                patientPhone: selection.patientPhone,
                dentistId: selection.dentist.id,
                dentistName: selection.dentist.name,
                specialty: selection.specialty.name,
                date: selection.date,
                time: selection.time,
                price: selection.specialty.price
            });
            router.push('/client/confirmation');
        }
    };

    return (
        <div className="min-h-[calc(100vh-64px)] bg-background-light dark:bg-background-dark py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                {/* Progress Bar */}
                <div className="mb-12">
                    <div className="flex items-center justify-between relative">
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full -z-10"></div>
                        <div className={`absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary rounded-full -z-10 transition-all duration-500`} style={{ width: `${((step - 1) / 3) * 100}%` }}></div>

                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className={`size-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${step >= i ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-110' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
                                {step > i ? <Check size={18} /> : i}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs font-medium text-slate-500 dark:text-slate-400 px-2">
                        <span>Especialidade</span>
                        <span>Profissional</span>
                        <span>Horário</span>
                        <span>Identificação</span>
                    </div>
                </div>

                {/* Steps Content */}
                <div className="bg-white dark:bg-surface-dark rounded-3xl shadow-xl p-6 md:p-10 min-h-[400px] relative overflow-hidden">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center">Qual procedimento você precisa?</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {specialties.map((item) => (
                                        <button
                                            key={item.id}
                                            onClick={() => {
                                                setSelection({ ...selection, specialty: item });
                                                nextStep();
                                            }}
                                            className="flex flex-col items-center gap-3 p-6 rounded-2xl border-2 border-slate-100 dark:border-slate-800 hover:border-primary/50 hover:bg-primary/5 transition-all group text-center"
                                        >
                                            <span className="text-4xl mb-2 group-hover:scale-110 transition-transform block">{item.icon}</span>
                                            <h3 className="font-bold text-slate-900 dark:text-white">{item.name}</h3>
                                            <p className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">{item.price}</p>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center">Escolha o Profissional</h2>
                                <div className="grid grid-cols-1 gap-4">
                                    {dentists.map((dentist) => (
                                        <button
                                            key={dentist.id}
                                            onClick={() => {
                                                setSelection({ ...selection, dentist: dentist });
                                                nextStep();
                                            }}
                                            className="flex items-center gap-4 p-4 rounded-2xl border-2 border-slate-100 dark:border-slate-800 hover:border-primary/50 hover:bg-primary/5 transition-all text-left"
                                        >
                                            {dentist.avatar ? (
                                                <img src={dentist.avatar} alt={dentist.name} className="size-16 rounded-full object-cover border-2 border-white dark:border-surface-dark shadow-md" />
                                            ) : (
                                                <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-bold border-2 border-white dark:border-surface-dark shadow-md">
                                                    {dentist.name.charAt(4)}
                                                </div>
                                            )}
                                            <div className="flex-1">
                                                <h3 className="font-bold text-slate-900 dark:text-white text-lg">{dentist.name}</h3>
                                                <p className="text-slate-500 dark:text-slate-400 text-sm">{dentist.specialty}</p>
                                                <div className="flex items-center gap-1 mt-1 text-amber-500 text-sm font-bold">
                                                    <Star size={14} className="fill-current" />
                                                    {dentist.rating || 5.0}
                                                </div>
                                            </div>
                                            <ChevronRight className="text-slate-300" />
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center">Escolha o Horário</h2>
                                <div className="flex flex-col gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Data</label>
                                        <input
                                            type="date"
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none"
                                            onChange={(e) => setSelection({ ...selection, date: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Horários Disponíveis</label>
                                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                            {timeSlots.map((time) => (
                                                <button
                                                    key={time}
                                                    onClick={() => setSelection({ ...selection, time: time })}
                                                    className={`py-2 px-4 rounded-xl text-sm font-bold border-2 transition-all ${selection.time === time
                                                            ? 'border-primary bg-primary text-white shadow-lg shadow-primary/25'
                                                            : 'border-slate-100 dark:border-slate-800 hover:border-primary/50 text-slate-600 dark:text-slate-300'
                                                        }`}
                                                >
                                                    {time}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <button
                                        onClick={nextStep}
                                        disabled={!selection.date || !selection.time}
                                        className="w-full py-3.5 bg-primary disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-dark text-white font-bold rounded-xl shadow-lg shadow-primary/25 transition-all"
                                    >
                                        Continuar
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center">Seus Dados</h2>
                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Nome Completo</label>
                                        <input
                                            type="text"
                                            placeholder="Seu nome"
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none"
                                            onChange={(e) => setSelection({ ...selection, patientName: e.target.value })}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Telefone / WhatsApp</label>
                                        <input
                                            type="tel"
                                            placeholder="(00) 00000-0000"
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-background-dark border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/50 outline-none"
                                            onChange={(e) => setSelection({ ...selection, patientPhone: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="bg-slate-50 dark:bg-background-dark p-4 rounded-xl space-y-2 border border-slate-100 dark:border-slate-800">
                                    <h3 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider mb-3">Resumo</h3>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500 dark:text-slate-400">Procedimento:</span>
                                        <span className="font-medium text-slate-900 dark:text-white">{selection.specialty?.name}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500 dark:text-slate-400">Profissional:</span>
                                        <span className="font-medium text-slate-900 dark:text-white">{selection.dentist?.name}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-500 dark:text-slate-400">Data e Hora:</span>
                                        <span className="font-medium text-slate-900 dark:text-white">{selection.date} às {selection.time}</span>
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <button
                                        onClick={handleConfirm}
                                        disabled={!selection.patientName || !selection.patientPhone}
                                        className="w-full py-3.5 bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-green-600 text-white font-bold rounded-xl shadow-lg shadow-green-500/25 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Check size={20} />
                                        Confirmar Agendamento
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Back Button */}
                    {step > 1 && (
                        <button
                            onClick={prevStep}
                            className="absolute top-6 left-6 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 transition-colors"
                        >
                            <ChevronLeft size={24} />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
