"use client";

import React from 'react';
import { LucideIcon, CheckCircle, Clock } from 'lucide-react';

interface KPICardProps {
    title: string;
    value: string;
    icon: LucideIcon;
    badgeText?: string;
    badgeColor?: string; // e.g., "bg-green-50 text-green-600"
    delay?: string; // animation delay class
}

export function KPICard({ title, value, icon: Icon, badgeText, badgeColor, delay }: KPICardProps) {
    return (
        <div className={`flex flex-col gap-4 rounded-2xl p-6 bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-gray-800 shadow-soft hover:shadow-lg transition-shadow duration-300 group animate-enter ${delay || ''}`}>
            <div className="flex justify-between items-start">
                <div className="p-3 bg-background-light dark:bg-background-dark rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon size={24} />
                </div>
                {badgeText && (
                    <span className={`text-xs font-medium px-2 py-1 rounded-lg ${badgeColor || 'bg-primary/10 text-primary'}`}>
                        {badgeText}
                    </span>
                )}
            </div>
            <div>
                <p className="text-text-secondary text-sm font-medium mb-1">{title}</p>
                <p className="text-text-main dark:text-white text-3xl font-bold tracking-tight">{value}</p>
            </div>
        </div>
    );
}

interface AppointmentItemProps {
    time: string;
    period: "AM" | "PM";
    patientName: string;
    treatment: string;
    imageUrl: string;
    status: "Confirmado" | "Aguardando";
    delay?: string;
}

export function AppointmentItem({ time, period, patientName, treatment, imageUrl, status, delay }: AppointmentItemProps) {
    const isConfirmed = status === "Confirmado";

    return (
        <div className={`flex flex-col sm:flex-row items-center gap-4 bg-surface-light dark:bg-surface-dark p-4 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-md transition-all animate-enter ${delay || ''}`}>
            <div className="flex items-center gap-4 w-full sm:w-auto">
                <div className="flex flex-col items-center justify-center min-w-[60px] h-14 bg-background-light dark:bg-background-dark rounded-xl">
                    <span className="text-text-main dark:text-white font-bold text-lg">{time}</span>
                    <span className="text-text-secondary text-xs uppercase">{period}</span>
                </div>
                <div className="h-12 w-px bg-gray-100 dark:bg-gray-700 hidden sm:block"></div>
                <div
                    className="bg-center bg-no-repeat bg-cover rounded-full h-14 w-14 shrink-0 shadow-inner"
                    style={{ backgroundImage: `url("${imageUrl}")` }}
                ></div>
                <div className="flex flex-col justify-center flex-1">
                    <p className="text-text-main dark:text-white text-base font-bold line-clamp-1">{patientName}</p>
                    <p className="text-text-secondary text-sm font-medium line-clamp-1">{treatment}</p>
                </div>
            </div>
            <div className="w-full sm:w-auto sm:ml-auto flex items-center justify-between sm:justify-end gap-3 mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-0 border-gray-100 dark:border-gray-800">
                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold ${isConfirmed ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300' : 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-300'}`}>
                    {isConfirmed ? <CheckCircle size={14} /> : <Clock size={14} />}
                    {status}
                </span>
                <button className="flex cursor-pointer items-center justify-center rounded-xl h-9 px-5 bg-primary/10 hover:bg-primary hover:text-white text-primary text-sm font-bold transition-all">
                    <span>Check-in</span>
                </button>
            </div>
        </div>
    );
}
