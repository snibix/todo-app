import {COLUMNS, type Task} from "../types/task.ts";


interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
  onEdit: (task: Task) => void;
  onMove: (id: number, direction: "left" | "right") => void;
}

export default function TaskCard({ task, onDelete, onEdit, onMove }: TaskCardProps) {
  const statusIndex = COLUMNS.findIndex(c => c.id === task.status);
  const canMoveLeft = statusIndex > 0;
  const canMoveRight = statusIndex < COLUMNS.length - 1;

  return (
    <div className="group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-slate-800 text-sm leading-snug">{task.title}</h3>
      </div>

      <p className="text-xs text-slate-400 mb-3 line-clamp-2">{task.desc}</p>

      {task.echeance && (
        <div className="flex items-center gap-1 mb-3">
          <svg className="w-3 h-3 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-xs text-slate-300">{new Date(task.echeance).toLocaleDateString("fr-FR")}</span>
        </div>
      )}

      <div className="flex items-center justify-between pt-2 border-t border-slate-50">
        {/* Move buttons */}
        <div className="flex gap-1">
          <button
            onClick={() => canMoveLeft && onMove(task.id, "left")}
            disabled={!canMoveLeft}
            className="p-1 rounded-lg text-slate-300 hover:text-slate-600 hover:bg-slate-100 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
            title="Reculer"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => canMoveRight && onMove(task.id, "right")}
            disabled={!canMoveRight}
            className="p-1 rounded-lg text-slate-300 hover:text-slate-600 hover:bg-slate-100 disabled:opacity-20 disabled:cursor-not-allowed transition-all"
            title="Avancer"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Action buttons */}
        <div className="flex gap-1">
          <button
            onClick={() => onEdit(task)}
            className="p-1 rounded-lg text-slate-300 hover:text-blue-500 hover:bg-blue-50 transition-all"
            title="Modifier"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-1 rounded-lg text-slate-300 hover:text-red-500 hover:bg-red-50 transition-all"
            title="Supprimer"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
