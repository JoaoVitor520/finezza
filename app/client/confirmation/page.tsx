"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, MapPin, Phone } from 'lucide-react';

export default function ConfirmationPage() {
    return (
        <div className="min-h-[calc(100vh-64px)] bg-background-light dark:bg-background-dark flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white dark:bg-surface-dark w-full max-w-md rounded-3xl shadow-2xl p-8 text-center border border-slate-100 dark:border-slate-800"
            >
                <div className="size-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 dark:text-green-400">
                    <CheckCircle size={40} />
                </div>

                <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Agendamento Confirmado!</h1>
                <p className="text-slate-500 dark:text-slate-400 mb-8">Enviamos os detalhes para o seu WhatsApp.</p>

                <div className="bg-slate-50 dark:bg-background-dark rounded-2xl p-6 mb-8 text-left space-y-4 border border-slate-100 dark:border-slate-800">
                    <div className="flex items-start gap-3">
                        <Calendar className="text-primary mt-0.5" size={20} />
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">24 de Outubro, 2023</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Terça-feira às 14:00</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <MapPin className="text-primary mt-0.5" size={20} />
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">Finezza Odontologia</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Av. Paulista, 1000 - Sala 42</p>
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <Link
                        href="/"
                        className="block w-full py-3.5 bg-primary hover:bg-primary-dark text-white font-bold rounded-xl shadow-lg shadow-primary/25 transition-all"
                    >
                        Voltar ao Início
                    </Link>
                    <button className="block w-full py-3.5 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl transition-all">
                        Adicionar ao Calendário
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
