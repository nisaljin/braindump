'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Trash2, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TaskCard({ task, onUpdate, onDelete }) {
    const priorityColors = {
        High: "text-rose-400 bg-rose-400/10 border-rose-400/20",
        Medium: "text-amber-400 bg-amber-400/10 border-amber-400/20",
        Low: "text-blue-400 bg-blue-400/10 border-blue-400/20"
    };

    const categoryColors = {
        Work: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20",
        Personal: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
        Health: "text-rose-400 bg-rose-400/10 border-rose-400/20",
        Finance: "text-amber-400 bg-amber-400/10 border-amber-400/20"
    };

    return (
        <motion.div
            layout
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            whileHover={{ y: -2 }}
            className="group"
        >
            <Card className="bg-zinc-900/50 border-white/5 group-hover:border-white/10 transition-colors shadow-sm overflow-hidden">
                <CardContent className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-zinc-100 text-sm leading-snug">
                            {task.title}
                        </h3>
                        <button
                            onClick={() => onDelete(task.id)}
                            className="opacity-0 group-hover:opacity-100 transition-opacity text-zinc-500 hover:text-rose-400"
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                        </button>
                    </div>

                    {task.notes && (
                        <p className="text-zinc-400 text-xs line-clamp-2">
                            {task.notes}
                        </p>
                    )}

                    <div className="flex flex-wrap gap-2 items-center">
                        <Badge variant="outline" className={cn("text-[10px] font-medium px-1.5 py-0 h-5 border", categoryColors[task.category] || "text-zinc-400")}>
                            {task.category}
                        </Badge>
                        <Badge variant="outline" className={cn("text-[10px] font-medium px-1.5 py-0 h-5 border", priorityColors[task.priority])}>
                            {task.priority}
                        </Badge>
                        {task.due_date && (
                            <div className="flex items-center gap-1.5 text-zinc-500 text-[10px]">
                                <Calendar className="w-3 h-3" />
                                <span>{task.due_date}</span>
                            </div>
                        )}
                    </div>
                </CardContent>

                {task.status !== 'Done' && (
                    <div className="px-4 pb-3 flex justify-end">
                        <button
                            onClick={() => onUpdate(task.id, { status: task.status === 'To Do' ? 'In Progress' : 'Done' })}
                            className="text-zinc-500 hover:text-zinc-200 transition-colors"
                        >
                            <CheckCircle2 className="w-4 h-4" />
                        </button>
                    </div>
                )}
            </Card>
        </motion.div>
    );
}
