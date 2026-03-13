import type {Task} from "../types/task.ts";

const API_URL = "http://localhost:8080/tasks";

export const taskService = {
    getAll: async () => {
        const res = await fetch(API_URL);
        if(!res.ok){
            throw new Error(`Erreur ${res.status}`)
        }
        return res.json();
    },

    create: async (task: Omit<Task, "id">) => {
        const res = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(task),
        });
        if(!res.ok){
            throw new Error(`Erreur ${res.status}`)
        }
        return res.json();
    },

    update: async (id: number, task: Omit<Task, "id">) => {
        const res = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(task),
        });
        if(!res.ok){
            throw new Error(`Erreur ${res.status}`)
        }
        return res.json();
    },

    delete: async (id: number) => {
        await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    },

    getTaskById: async (id : number)=> {
           const res = await  fetch(`${API_URL}/${id}`);

           if(!res.ok){
            throw new Error(`Erreur ${res.status}`)
            }

           return res.json();
    },
};