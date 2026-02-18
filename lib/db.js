import Dexie from 'dexie';

export const db = new Dexie('BrainDumpDB');

db.version(1).stores({
    tasks: '++id, title, category, priority, due_date, status, created_at'
});

export const CATEGORIES = ['Work', 'Personal', 'Health', 'Finance'];
export const PRIORITIES = ['High', 'Medium', 'Low'];
export const STATUSES = ['To Do', 'In Progress', 'Done'];
