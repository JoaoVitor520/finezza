"use client";

import React from 'react';
import Link from 'next/link';
import { Stethoscope } from 'lucide-react';

export default function ClientLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white flex flex-col">
            {/* Simple Header */}
            <header className="w-full bg-white/80 dark:bg-surface-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="flex items-center justify-center size-8 rounded-full bg-gradient-to-br from-primary to-[#098a85] text-white">
                            <Stethoscope size={18} />
                        </div>
                        <span className="text-lg font-bold tracking-tight">Finezza</span>
                    </Link>
                    <nav className="hidden md:flex gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
                        <a href="#" className="hover:text-primary transition-colors">Especialidades</a>
                        <a href="#" className="hover:text-primary transition-colors">Corpo Clínico</a>
                        <a href="#" className="hover:text-primary transition-colors">Convênios</a>
                        <a href="#" className="hover:text-primary transition-colors">Contato</a>
                    </nav>
                    <Link href="/" className="text-sm font-bold text-primary hover:underline">
                        Área do Paciente
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1">
                {children}
            </main>

            {/* Simple Footer */}
            <footer className="bg-white dark:bg-surface-dark border-t border-slate-200 dark:border-slate-800 py-8">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-sm text-slate-500 dark:text-slate-400">© 2023 Finezza Odontologia. Todos os direitos reservados.</p>
                </div>
            </footer>
        </div>
    );
}
