"use client";

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { KPICard, AppointmentItem } from '@/components/DashboardWidgets';
import { Calendar, Users, DollarSign, AlertCircle, ArrowRight, Bell } from 'lucide-react';

export default function DashboardPage() {
    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-text-main dark:text-white h-screen overflow-hidden flex">
            <Sidebar />

            {/* Main Content */}
            <main className="flex-1 h-full overflow-y-auto relative scroll-smooth">
                <div className="max-w-[1200px] mx-auto p-6 md:p-10 flex flex-col gap-8 pb-20">
                    {/* Header Section */}
                    <header className="flex justify-between items-center animate-enter">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold text-text-main dark:text-white">Bom dia, Dr. Roberto.</h2>
                            <p className="text-text-secondary mt-1">Aqui está o resumo dos seus atendimentos hoje.</p>
                        </div>
                        <div className="hidden md:block">
                            <span className="px-4 py-2 bg-white dark:bg-surface-dark rounded-full text-sm font-medium text-text-secondary shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-2">
                                <Calendar size={18} />
                                24 Outubro, 2023
                            </span>
                        </div>
                    </header>

                    {/* Urgency Alert Card */}
                    <div className="animate-enter delay-100">
                        <div className="urgent-card-animation relative flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl bg-red-50 dark:bg-red-900/10 p-5 border border-red-200 dark:border-red-800">
                            <div className="flex items-start gap-4">
                                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-red-100 dark:bg-red-900/30 text-urgent shrink-0">
                                    <Bell size={24} />
                                </div>
                                <div className="flex flex-col gap-1">
                                    <p className="text-red-900 dark:text-red-100 text-base font-bold leading-tight">Solicitação de Urgência Pendente</p>
                                    <p className="text-red-700 dark:text-red-300 text-sm font-medium leading-normal">Paciente: Ana Silva - Dor de dente severa.</p>
                                </div>
                            </div>
                            <button className="flex w-full md:w-auto min-w-[140px] cursor-pointer items-center justify-center rounded-xl h-10 px-6 bg-urgent hover:bg-red-600 text-white gap-2 text-sm font-bold transition-all shadow-md hover:shadow-lg">
                                <span>Ver Detalhes</span>
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    </div>

                    {/* KPI Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-enter delay-200">
                        <KPICard
                            title="Pacientes Hoje"
                            value="08"
                            icon={Users}
                            badgeText="+2 novos"
                        />
                        <KPICard
                            title="Faturamento Dia"
                            value="R$ 4.250"
                            icon={DollarSign}
                            badgeText="Previsto"
                            badgeColor="bg-green-50 dark:bg-green-900/20 text-green-600"
                        />
                        <KPICard
                            title="Urgências Pendentes"
                            value="01"
                            icon={AlertCircle}
                            badgeText="Ação Necessária"
                            badgeColor="bg-red-50 dark:bg-red-900/20 text-red-500"
                        />
                    </div>

                    {/* Appointments List Section */}
                    <div className="flex flex-col gap-4 animate-enter delay-300">
                        <div className="flex justify-between items-end px-2">
                            <h3 className="text-xl font-bold text-text-main dark:text-white">Próximos Agendamentos</h3>
                            <a href="#" className="text-primary text-sm font-bold hover:underline">Ver Agenda Completa</a>
                        </div>
                        <div className="flex flex-col gap-3">
                            <AppointmentItem
                                time="09:00"
                                period="AM"
                                patientName="Carlos M."
                                treatment="Limpeza e Profilaxia"
                                imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuAawLZ3qEY6x2PgLdf5qKVM5uFFzsDTFXVfM4IuCRaR1jC04PLtp0cnH6rcc6mo_hqvANW3urIxyz20HDXt8GU6eJ05BDD23TOmsBcJhrNJhVqnhJIl4JczQfOTDMriVmoRmZR0R0ccivcwdZLrM7sBdbB37hApNPxnhlNYY7J-JkXom6Y7rgwU9WvTle2YGHDjQnMKc_b3RpPVn5nXTAjVdrDMccN8hxlxXSlUL_94lAEwswzEoGfvdBVIFe1wh1CdjW5fIHCMlQ"
                                status="Confirmado"
                                delay="delay-400"
                            />
                            <AppointmentItem
                                time="10:30"
                                period="AM"
                                patientName="Julia R."
                                treatment="Manutenção Ortodôntica"
                                imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuA-ts8TxsFZSVaLeAP6u-uocsLTsZ9GFhSWum8vJn8Pi5SZSLBbJ5wjgMjlEkjhfcH9RxAl6dnyfyLgi88pzex5qlpyzbf5wIF06H2JAEKsbXYec4ts-DvJzNgmp0IvRWorhLfy6ioL9rZFh7FGZri0hEEnq-c_wAIiXZEXB7XsUDDedVg1zT-R1_xOfGR5IziMlbDbzJCyLFkEH9NLEoWokRoPahYvfN3VrTsFUZp-m2oX82D7ja26moCVOWXAy7Z5f-w25CKFSQ"
                                status="Aguardando"
                                delay="delay-500"
                            />
                            <AppointmentItem
                                time="13:00"
                                period="PM"
                                patientName="Roberto F."
                                treatment="Implante (Cirurgia)"
                                imageUrl="https://lh3.googleusercontent.com/aida-public/AB6AXuC28ra4gHZ4xYCyr25N5ieBvWmCt4adUp2FKja7ooNMuiWicr-wUMCetf9g0eGN0hW9LC4dpYXjgWCD_Z5mOg8_8pDLL1IpHGVRE6i7ta5JqjCfzn3jxCZxQoXz3GqgwfHkgr_3HxT4XD21ZNuaheB5XP6hFGt7qU0JlGuvgbj3USUJDJgEN97E9GcG4bgXIlMy-qRYed3alxHgaFU1Ye5AWuFu60LbZHYWn3ZsHQpWc5tGqjvtEtre_PloEvBRKRv4HJAy_KCPlw"
                                status="Confirmado"
                                delay="delay-500"
                            />
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
