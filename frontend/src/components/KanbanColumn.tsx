import { type Task } from "../types/task";
import TaskCard from "./TaskCard";

interface KanbanColumnProps {
  id: string;
  label: string;
  color: string;
  dot: string;
  tasks: Task[];
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
  onMove: (id: number, direction: "left" | "right") => void;
}

export default function KanbanColumn({ label, color, dot, tasks, onDelete, onEdit, onMove }: KanbanColumnProps) {
  return (
    <div className="flex flex-col gap-3">
      {/* Column Header */}
      <div className="flex items-center gap-2 mb-1">
        <div className={`w-2 h-2 rounded-full ${dot}`} />
        <span className={`text-sm font-semibold ${color}`}>{label}</span>
        <span className="ml-auto text-xs font-medium text-slate-300 bg-slate-100 px-2 py-0.5 rounded-full">
          {tasks.length}
        </span>
      </div>

      {/* Tasks */}
      <div className="flex flex-col gap-2 min-h-32">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDelete}
            onEdit={onEdit}
            onMove={onMove}
          />
        ))}
        {tasks.length === 0 && (
          <div className="flex items-center justify-center h-20 rounded-xl border-2 border-dashed border-slate-200 text-slate-300 text-xs">
            Aucune tâche
          </div>
        )}
      </div>
    </div>
  );
}
