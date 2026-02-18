'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Square, Loader2 } from 'lucide-react';
import { useAudioRecorder } from '@/hooks/use-audio-recorder';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function InputIsland({ onTasksGenerated }) {
    const { isRecording, recordingTime, startRecording, stopRecording } = useAudioRecorder();
    const [status, setStatus] = useState('idle'); // idle, recording, transcribing, thinking

    const handleToggleRecording = async () => {
        if (isRecording) {
            setStatus('transcribing');
            const file = await stopRecording();
            if (!file) {
                setStatus('idle');
                return;
            }

            try {
                // 1. Transcribe
                const formData = new FormData();
                formData.append('file', file);
                const transcribeRes = await fetch('/api/transcribe', {
                    method: 'POST',
                    body: formData,
                });
                const { text, error: tError } = await transcribeRes.json();
                if (tError) throw new Error(tError);

                // 2. Generate Tasks
                setStatus('thinking');
                const generateRes = await fetch('/api/generate', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ text }),
                });
                const { tasks, error: gError } = await generateRes.json();
                if (gError) throw new Error(gError);

                onTasksGenerated(tasks);
                setStatus('idle');
            } catch (err) {
                console.error('Processing failed:', err);
                setStatus('idle');
            }
        } else {
            setStatus('recording');
            await startRecording();
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
            <motion.div
                layout
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={cn(
                    "bg-zinc-900 border border-white/10 shadow-2xl rounded-full px-4 py-2 flex items-center gap-4 min-w-[200px] h-14 transition-all duration-300",
                    status === 'recording' && "bg-zinc-800 border-red-500/50 min-w-[240px]"
                )}
            >
                <AnimatePresence mode="wait">
                    {status === 'idle' && (
                        <motion.div
                            key="idle"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-3 w-full justify-between"
                        >
                            <span className="text-zinc-400 text-sm font-medium ml-2">Don't type. Just talk.</span>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="rounded-full bg-white/5 hover:bg-white/10 h-10 w-10 transition-transform active:scale-90"
                                onClick={handleToggleRecording}
                            >
                                <Mic className="w-5 h-5 text-zinc-100" />
                            </Button>
                        </motion.div>
                    )}

                    {status === 'recording' && (
                        <motion.div
                            key="recording"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-4 w-full justify-between"
                        >
                            <div className="flex items-center gap-3 ml-2">
                                <div className="flex gap-1 h-4 items-center">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <motion.div
                                            key={i}
                                            animate={{ height: [4, 16, 4] }}
                                            transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                                            className="w-1 bg-red-500 rounded-full"
                                        />
                                    ))}
                                </div>
                                <span className="text-red-500 text-sm font-mono">{formatTime(recordingTime)}</span>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="rounded-full bg-red-500/20 hover:bg-red-500/30 h-10 w-10 border border-red-500/50 active:scale-95"
                                onClick={handleToggleRecording}
                            >
                                <Square className="w-4 h-4 text-red-500 fill-red-500" />
                            </Button>
                        </motion.div>
                    )}

                    {(status === 'transcribing' || status === 'thinking') && (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex items-center gap-3 w-full px-2"
                        >
                            <Loader2 className="w-4 h-4 text-zinc-100 animate-spin" />
                            <span className="text-zinc-100 text-sm font-medium capitalize">
                                {status === 'transcribing' ? 'Transcribing...' : 'Thinking...'}
                            </span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
