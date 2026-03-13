import {useEffect, useState} from "react";
import { type Task, COLUMNS } from "../types/task";
import KanbanColumn from "./KanbanColumn";
import TaskModal from "./TaskModal";
import {taskService} from "../services/taskService.ts";

export default function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);


  const handleSave = async (formData: Omit<Task, "id">) => {
    console.log(formData);
    if (editingTask) {
      // UPDATE → on envoie au backend et on récupère la tâche mise à jour
      const updated = await taskService.update(editingTask.id,formData);
      setTasks(tasks.map(t => t.id === editingTask.id ? updated : t ));
      console.log(formData);
    } else {
      const created = await taskService.create(formData);
      setTasks([...tasks,created]);
    }
    setEditingTask(null);
  };

  const handleDelete = async (id: number) => {
    await taskService.delete(id);
    setTasks(tasks.filter(t => t.id !== id));}

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const handleMove = async (id: number, direction: "left" | "right") => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;

    const currentIndex = COLUMNS.findIndex(c => c.id === task.status);
    const newIndex = direction === "left" ? currentIndex - 1 : currentIndex + 1;
    if (newIndex < 0 || newIndex >= COLUMNS.length) return;

    const updatedTask = { ...task, status: COLUMNS[newIndex].id };
    const updated = await taskService.update(id,updatedTask);
    setTasks(tasks.map(t => t.id === id ? updated : t ));
    // 4. setTasks
  };



  const openNewModal = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  useEffect(()=> {

    const fetchTask = async () =>{
      const res = await taskService.getAll();
      setTasks(res);
    }
  fetchTask()
  },[])
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Tableau de bord</h1>
            <p className="text-sm text-slate-400 mt-0.5">{tasks.length} tâche{tasks.length > 1 ? "s" : ""} au total</p>
          </div>
          <button
            onClick={openNewModal}
            className="flex items-center gap-2 px-4 py-2.5 bg-slate-900 text-white text-sm font-medium rounded-xl hover:bg-slate-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Nouvelle tâche
          </button>
        </div>
      </div>

      {/* Kanban Board */}
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="grid grid-cols-4 gap-5">
          {COLUMNS.map(col => (
            <KanbanColumn
              key={col.id}
              id={col.id}
              label={col.label}
              color={col.color}
              dot={col.dot}
              tasks={tasks.filter(t => t.status === col.id)}
              onDelete={handleDelete}
              onEdit={handleEdit}
              onMove={handleMove}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <TaskModal
          task={editingTask}
          onSave={handleSave}
          onClose={() => { setModalOpen(false); setEditingTask(null); }}
        />
      )}
    </div>
  );
}
