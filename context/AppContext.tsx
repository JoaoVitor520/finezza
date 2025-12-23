"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

// Types
export interface Dentist {
    id: number;
    name: string;
    specialty: string;
    cro: string;
    email: string;
    phone: string;
    status: string;
    avatar: string | null;
    rating?: number;
}

export interface Appointment {
    id: number;
    patientName: string;
    patientPhone: string;
    dentistId: number;
    dentistName: string;
    specialty: string;
    date: string;
    time: string;
    status: 'Confirmado' | 'Pendente' | 'Concluído' | 'Cancelado';
    price?: string;
}

interface AppContextType {
    dentists: Dentist[];
    appointments: Appointment[];
    addDentist: (dentist: Omit<Dentist, 'id'>) => void;
    addAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
    updateAppointmentStatus: (id: number, status: Appointment['status']) => void;
    getDentistById: (id: number) => Dentist | undefined;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initial Mock Data
const initialDentists: Dentist[] = [
    { id: 1, name: 'Dr. Roberto Silva', specialty: 'Ortodontia', cro: '12345-SP', email: 'roberto@finezza.com', phone: '(11) 99999-8888', status: 'Ativo', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLODPFUfjtOZ4wtq3astoMChd8KLn-BSNxasgRNJqC-q2GDvhh1VdGRgAVgZZVpNpgdo3BViEaZp3LczmpzeU3XsT4-N_go34jdRZZB8Lbf3GNKoufnnnK33nPUEQWGzGD6_6a_wPQK2EFsdzyAizkSUDxkZZ8W8b5FQDIIVE4bK4zxRY8wC-fEbgfFRQnB3_F1Jq-qldILpTEEPnSMpyIPhkWP9NAoJVe4cevt_2t15FHGaZlNaxXK_TV4nGfdn_WZLfGPh4q5A', rating: 4.9 },
    { id: 2, name: 'Dra. Paula Souza', specialty: 'Estética', cro: '67890-SP', email: 'paula@finezza.com', phone: '(11) 97777-6666', status: 'Ativo', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB668JWseLJ3d-OyhB7XcNHRrs9QNVlpSnsOLCKgoXMGVMySZ7gSfEvyyYSWrK5_zjgqzFJfHAXe6vLr4XfmK6A560bDPfLjncQBFtQDqDEEM6vwhcx6duZgLtVU1OdsJ-D-BBZfOlBGyPl-hu3qrB-IdwclFfEOKS1bKDOOAElpU8feM4jVXM9wsZUF1vsH5tKS8-YSi8MejE34r1WxRlWSzIhnvtdJ9nMDPbYTNarQDWfTiN5CrufCZIvXMPB_LK71z4BSk5pYQ', rating: 5.0 },
    { id: 3, name: 'Dr. Carlos Mendes', specialty: 'Implantodontia', cro: '54321-SP', email: 'carlos@finezza.com', phone: '(11) 95555-4444', status: 'Férias', avatar: null, rating: 4.8 },
];

const initialAppointments: Appointment[] = [
    { id: 1, patientName: 'Amanda Costa', patientPhone: '(11) 99999-1111', dentistId: 1, dentistName: 'Dr. Roberto Silva', specialty: 'Limpeza e Clareamento', date: '2023-10-24', time: '14:00', status: 'Confirmado', price: 'R$ 250' },
    { id: 2, patientName: 'Roberto Souza', patientPhone: '(11) 99999-2222', dentistId: 3, dentistName: 'Dr. Carlos Mendes', specialty: 'Implante Dentário', date: '2023-10-24', time: '15:30', status: 'Pendente', price: 'R$ 2500' },
    { id: 3, patientName: 'Julia Menezes', patientPhone: '(11) 99999-3333', dentistId: 1, dentistName: 'Dr. Roberto Silva', specialty: 'Manutenção Ortodôntica', date: '2023-10-24', time: '16:45', status: 'Confirmado', price: 'R$ 150' },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [dentists, setDentists] = useState<Dentist[]>(initialDentists);
    const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
    const [isInitialized, setIsInitialized] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedDentists = localStorage.getItem('finezza_dentists');
            const storedAppointments = localStorage.getItem('finezza_appointments');

            if (storedDentists) setDentists(JSON.parse(storedDentists));
            if (storedAppointments) setAppointments(JSON.parse(storedAppointments));
            setIsInitialized(true);
        }
    }, []);

    // Save to localStorage on change
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem('finezza_dentists', JSON.stringify(dentists));
            localStorage.setItem('finezza_appointments', JSON.stringify(appointments));
        }
    }, [dentists, appointments, isInitialized]);

    const addDentist = (dentist: Omit<Dentist, 'id'>) => {
        const newDentist = {
            ...dentist,
            id: Date.now(), // Simple ID generation
            avatar: null,
            rating: 5.0
        };
        setDentists(prev => [...prev, newDentist]);
    };

    const addAppointment = (appointment: Omit<Appointment, 'id' | 'status'>) => {
        const newAppointment: Appointment = {
            ...appointment,
            id: Date.now(),
            status: 'Pendente'
        };
        setAppointments(prev => [...prev, newAppointment]);
    };

    const updateAppointmentStatus = (id: number, status: Appointment['status']) => {
        setAppointments(prev => prev.map(app =>
            app.id === id ? { ...app, status } : app
        ));
    };

    const getDentistById = (id: number) => dentists.find(d => d.id === id);

    return (
        <AppContext.Provider value={{
            dentists,
            appointments,
            addDentist,
            addAppointment,
            updateAppointmentStatus,
            getDentistById
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
