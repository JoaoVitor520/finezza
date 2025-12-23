"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Lock, Eye, ArrowRight, FileText, EyeOff } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        // Mock Authentication Delay
        setTimeout(() => {
            if (email === 'admin' && password === 'admin123') {
                // Success
                if (typeof window !== 'undefined') {
                    localStorage.setItem('user_role', 'admin');
                    localStorage.setItem('user_name', 'Administrador');
                }
                router.push('/dashboard');
            } else {
                // Failure
                setError('Credenciais inválidas. Tente admin / admin123');
                setIsLoading(false);
            }
        }, 1000);
    };

    return (
        <div className="relative flex min-h-screen w-full flex-row overflow-hidden bg-background-light dark:bg-background-dark font-display text-text-main-light dark:text-text-main-dark transition-colors duration-300">
            {/* Left Side: Visual/Hero */}
            <div className="hidden lg:flex w-1/2 relative bg-primary items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div
                        className="w-full h-full bg-center bg-no-repeat bg-cover opacity-60 mix-blend-overlay"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJ5WCC1cF2lhQPmhfA_DhcSOp4P4RhJbuq7E_EgzGYLg3osA09I-bBGy3hrsdCyYnqNMF1-oghyq-yvJSojWEAD3NtBAjFvdz6QTMBoDGpzjwOtwCUvAw-nCAn79IbEc8djke_NuLL5Kjp-SyqI2mhku0_cP4eD7Wixhk4dDP38jFJAmrTUfrqjkqlKxRh4-4vvT1PyGF9mz38RQt_52Zd-7n0VNZQlPysF-ca-ePwmsGh_X__eX2mq2Nm6bf6v9GektNF01Yjtg')" }}
                    >
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-primary/40"></div>
                </div>
                <div className="relative z-10 p-16 flex flex-col justify-between h-full w-full max-w-[700px]">
                    <div className="flex items-center gap-3 animate-enter" style={{ animationDelay: '0.1s' }}>
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                            {/* Placeholder for dentistry icon */}
                            <span className="text-white font-bold text-xl">F</span>
                        </div>
                        <h2 className="text-white font-bold text-2xl tracking-wide">FINEZZA</h2>
                    </div>
                    <div className="flex flex-col gap-6 animate-enter" style={{ animationDelay: '0.3s' }}>
                        <h1 className="text-white text-5xl font-bold leading-tight">
                            Seu sorriso,<br /> nossa excelência.
                        </h1>
                        <p className="text-white/90 text-lg leading-relaxed max-w-md font-light">
                            Acesse o portal exclusivo para pacientes, dentistas e gestores. Gerencie agendamentos, visualize documentos e acompanhe tratamentos em um só lugar.
                        </p>
                    </div>
                    <div className="flex gap-4 text-white/70 text-sm font-medium animate-enter" style={{ animationDelay: '0.5s' }}>
                        <span>© 2024 Finezza Odontologia</span>
                        <span>•</span>
                        <a href="#" className="hover:text-white transition-colors">Privacidade</a>
                        <span>•</span>
                        <a href="#" className="hover:text-white transition-colors">Termos</a>
                    </div>
                </div>
            </div>

            {/* Right Side: Login Form */}
            <div className="flex-1 flex flex-col justify-center items-center p-6 lg:p-24 relative z-20">
                {/* Mobile Header Logo (Visible only on small screens) */}
                <div className="lg:hidden absolute top-8 left-0 w-full flex justify-center pb-8">
                    <div className="flex items-center gap-2 text-primary dark:text-white">
                        <span className="text-[32px] font-bold">F</span>
                        <h2 className="font-bold text-2xl tracking-wide">FINEZZA</h2>
                    </div>
                </div>

                <div className="w-full max-w-[440px] flex flex-col gap-8 animate-enter" style={{ animationDelay: '0.2s' }}>
                    <div className="flex flex-col gap-2 text-center lg:text-left">
                        <h2 className="text-3xl lg:text-4xl font-bold text-text-main-light dark:text-text-main-dark tracking-tight">Bem-vindo de volta</h2>
                        <p className="text-text-sec-light dark:text-text-sec-dark text-base font-normal">
                            Acesse sua conta para continuar
                        </p>
                    </div>

                    <form className="flex flex-col gap-5" onSubmit={handleLogin}>
                        {/* Username Field */}
                        <div className="group">
                            <label htmlFor="username" className="block text-sm font-medium text-text-main-light dark:text-text-main-dark mb-2">
                                E-mail ou Usuário
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="text-text-sec-light dark:text-text-sec-dark group-focus-within:text-primary transition-colors" size={20} />
                                </div>
                                <input
                                    id="username"
                                    type="text"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Digite seu e-mail ou CPF"
                                    className="w-full pl-11 pr-4 py-3.5 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl text-text-main-light dark:text-text-main-dark placeholder:text-text-sec-light/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                                />
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="group">
                            <div className="flex justify-between items-center mb-2">
                                <label htmlFor="password" className="block text-sm font-medium text-text-main-light dark:text-text-main-dark">
                                    Senha
                                </label>
                                <a href="#" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                                    Esqueceu a senha?
                                </a>
                            </div>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="text-text-sec-light dark:text-text-sec-dark group-focus-within:text-primary transition-colors" size={20} />
                                </div>
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Digite sua senha"
                                    className="w-full pl-11 pr-12 py-3.5 bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark rounded-xl text-text-main-light dark:text-text-main-dark placeholder:text-text-sec-light/50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all shadow-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer text-text-sec-light dark:text-text-sec-dark hover:text-primary transition-colors"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        {error && (
                            <div className="p-3 rounded-lg bg-red-50 text-red-600 text-sm font-medium border border-red-200">
                                {error}
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            disabled={isLoading}
                            className="mt-4 w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-primary/30 transform transition-all active:scale-[0.98] flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <span>Entrando...</span>
                            ) : (
                                <>
                                    <span>Entrar na plataforma</span>
                                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer Links / Context */}
                    <div className="mt-4 pt-6 border-t border-border-light dark:border-border-dark text-center">
                        <p className="text-text-sec-light dark:text-text-sec-dark text-sm">
                            Não tem uma conta?
                            <a href="#" className="text-primary font-bold hover:underline ml-1">Solicitar acesso</a>
                        </p>
                        <div className="mt-6 flex items-center justify-center gap-4">
                            <div className="flex items-center gap-2 px-4 py-2 bg-background-light dark:bg-surface-dark rounded-full border border-border-light dark:border-border-dark shadow-sm">
                                <FileText className="text-primary" size={18} />
                                <span className="text-xs font-medium text-text-sec-light dark:text-text-sec-dark">Status de Documentos</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
