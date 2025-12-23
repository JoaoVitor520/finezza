"use client";

import React from 'react';
import Link from 'next/link';
import {
    Calendar,
    Star,
    Shield,
    Clock,
    MapPin,
    Phone,
    Instagram,
    Facebook,
    ArrowRight,
    CheckCircle
} from 'lucide-react';

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-background-dark font-display">
            {/* Navbar */}
            <nav className="fixed w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md z-50 border-b border-slate-100 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        <div className="flex items-center gap-2">
                            <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
                                F
                            </div>
                            <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Finezza</span>
                        </div>
                        <div className="hidden md:flex items-center gap-8">
                            <a href="#tratamentos" className="text-slate-600 dark:text-slate-300 hover:text-primary font-medium transition-colors">Tratamentos</a>
                            <a href="#sobre" className="text-slate-600 dark:text-slate-300 hover:text-primary font-medium transition-colors">Sobre Nós</a>
                            <a href="#depoimentos" className="text-slate-600 dark:text-slate-300 hover:text-primary font-medium transition-colors">Depoimentos</a>
                        </div>
                        <div className="flex items-center gap-4">
                            <Link
                                href="/login"
                                className="hidden md:block text-slate-500 hover:text-primary font-medium text-sm"
                            >
                                Área do Dentista
                            </Link>
                            <Link
                                href="/client/schedule"
                                className="bg-primary hover:bg-primary-dark text-white px-6 py-2.5 rounded-full font-bold shadow-lg shadow-primary/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                            >
                                <Calendar size={18} />
                                Agendar Consulta
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent -z-10"></div>
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm">
                            <Star size={16} className="fill-primary" />
                            Odontologia de Alta Performance
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white leading-tight">
                            Seu sorriso merece <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#098a85]">o melhor cuidado</span>.
                        </h1>
                        <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
                            Tecnologia avançada, conforto absoluto e especialistas dedicados a transformar sua saúde bucal e autoestima.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/client/schedule"
                                className="px-8 py-4 bg-primary hover:bg-primary-dark text-white text-lg font-bold rounded-2xl shadow-xl shadow-primary/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
                            >
                                Agendar Avaliação
                                <ArrowRight size={20} />
                            </Link>
                            <button className="px-8 py-4 bg-white dark:bg-surface-dark text-slate-700 dark:text-white text-lg font-bold rounded-2xl border-2 border-slate-100 dark:border-slate-800 hover:border-primary/50 transition-all flex items-center justify-center gap-2">
                                <Phone size={20} />
                                Fale Conosco
                            </button>
                        </div>
                        <div className="flex items-center gap-8 pt-4">
                            <div className="flex -space-x-4">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="size-12 rounded-full border-4 border-white dark:border-background-dark bg-slate-200 overflow-hidden">
                                        <img src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} alt="Cliente" />
                                    </div>
                                ))}
                            </div>
                            <div>
                                <div className="flex text-amber-500 mb-1">
                                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} className="fill-current" />)}
                                </div>
                                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                                    <span className="font-bold text-slate-900 dark:text-white">4.9/5</span> de 500+ avaliações
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-primary/20 rotate-2 hover:rotate-0 transition-transform duration-500">
                            <img
                                src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                                alt="Consultório Moderno"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-10 -left-10 z-20 bg-white dark:bg-surface-dark p-6 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 max-w-xs animate-bounce-slow">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
                                    <Shield size={24} />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900 dark:text-white">Garantia Total</p>
                                    <p className="text-xs text-slate-500">Qualidade certificada</p>
                                </div>
                            </div>
                            <p className="text-sm text-slate-600 dark:text-slate-300">
                                Utilizamos os melhores materiais do mercado para garantir a longevidade do seu sorriso.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="tratamentos" className="py-20 bg-slate-50 dark:bg-surface-dark/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Tratamentos Especializados</h2>
                        <p className="text-slate-600 dark:text-slate-400">Oferecemos uma gama completa de procedimentos odontológicos para cuidar da saúde e estética do seu sorriso.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: 'Implantes Dentários', desc: 'Recupere a função e estética com implantes de última geração.', icon: '🦷' },
                            { title: 'Ortodontia Digital', desc: 'Alinhadores invisíveis e aparelhos modernos para um sorriso perfeito.', icon: '✨' },
                            { title: 'Estética Dental', desc: 'Lentes de contato, clareamento e harmonização orofacial.', icon: '😁' },
                        ].map((item, i) => (
                            <div key={i} className="bg-white dark:bg-surface-dark p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-100 dark:border-slate-800">
                                <span className="text-4xl mb-6 block">{item.icon}</span>
                                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{item.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 mb-6">{item.desc}</p>
                                <Link href="/client/schedule" className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all">
                                    Saiba mais <ArrowRight size={16} />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-2 mb-6">
                                <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
                                    F
                                </div>
                                <span className="text-xl font-bold tracking-tight">Finezza</span>
                            </div>
                            <p className="text-slate-400 max-w-sm mb-8">
                                Transformando vidas através de sorrisos saudáveis e confiantes. Sua clínica odontológica de referência.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors"><Instagram size={20} /></a>
                                <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors"><Facebook size={20} /></a>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-6">Links Rápidos</h4>
                            <ul className="space-y-4 text-slate-400">
                                <li><a href="#" className="hover:text-primary transition-colors">Início</a></li>
                                <li><a href="#tratamentos" className="hover:text-primary transition-colors">Tratamentos</a></li>
                                <li><a href="#sobre" className="hover:text-primary transition-colors">Sobre Nós</a></li>
                                <li><Link href="/login" className="hover:text-primary transition-colors">Área do Dentista</Link></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold text-lg mb-6">Contato</h4>
                            <ul className="space-y-4 text-slate-400">
                                <li className="flex items-center gap-3">
                                    <MapPin size={18} className="text-primary" />
                                    Av. Paulista, 1000 - SP
                                </li>
                                <li className="flex items-center gap-3">
                                    <Phone size={18} className="text-primary" />
                                    (11) 99999-8888
                                </li>
                                <li className="flex items-center gap-3">
                                    <Clock size={18} className="text-primary" />
                                    Seg - Sex: 08h às 19h
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
                        © 2023 Finezza Odontologia. Todos os direitos reservados.
                    </div>
                </div>
            </footer>
        </div>
    );
}
