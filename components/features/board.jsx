'use client';

import React from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, STATUSES } from '@/lib/db';
import { TaskCard } from './task-card';
import { motion, AnimatePresence } from 'framer-motion';

export function Board() {
    const tasks = useLiveQuery(() => db.tasks.toArray()) || [];

    const handleUpdate = async (id, updates) => {
        await db.tasks.update(id, updates);
    };

    const handleDelete = async (id) => {
        await db.tasks.delete(id);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 h-full max-w-7xl mx-auto px-6 py-12">
            {STATUSES.map((status) => (
                <div key={status} className="flex flex-col gap-6">
                    <div className="flex items-center justify-between px-1">
                        <h2 className="text-zinc-100 font-semibold text-sm tracking-tight flex items-center gap-2">
                            {status}
                            <span className="text-zinc-500 font-normal ml-1">
                                {tasks.filter(t => t.status === status).length}
                            </span>
                        </h2>
                    </div>

                    <div className="flex flex-col gap-4 min-h-[500px]">
                        <AnimatePresence mode="popLayout">
                            {tasks
                                .filter((t) => (t.status || 'To Do') === status)
                                .sort((a, b) => b.created_at - a.created_at)
                                .map((task) => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                        onUpdate={handleUpdate}
                                        onDelete={handleDelete}
                                    />
                                ))}
                        </AnimatePresence>
                    </div>
                </div>
            ))}
        </div>
    );
}
