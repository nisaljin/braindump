'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Board } from '@/components/features/board';
import { InputIsland } from '@/components/features/input-island';
import { db } from '@/lib/db';
import { LogOut } from 'lucide-react';

export default function Dashboard() {
    const router = useRouter();

    const handleTasksGenerated = async (newTasks) => {
        const tasksToInsert = newTasks.map(task => ({
            ...task,
            status: 'To Do',
            created_at: Date.now()
        }));

        await db.tasks.bulkAdd(tasksToInsert);
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/');
        router.refresh();
    };

    return (
        <main className="min-h-screen bg-[#09090b] text-white selection:bg-zinc-100/10">
            <header className="px-6 py-6 max-w-7xl mx-auto flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
                        <div className="w-2 h-2 bg-black rounded-full" />
                    </div>
                    <h1 className="font-bold text-xl tracking-tight">BrainDump</h1>
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium uppercase tracking-wider">
                        <span>Sync Active</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    </div>
                    <button
                        onClick={handleLogout}
                        className="p-2 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-white transition-all"
                        title="Log out"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </header>

            <Board />

            <InputIsland onTasksGenerated={handleTasksGenerated} />

            <footer className="fixed bottom-0 w-full py-4 text-center pointer-events-none">
                <p className="text-zinc-600 text-[10px] uppercase tracking-widest font-medium">
                    Hold space to record · Built for focus
                </p>
            </footer>
        </main>
    );
}
