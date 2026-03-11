export type TaskStatus = "NON_COMMENCE" | "EN_COURS" | "EN_TEST" | "VALIDE";

export interface Task {
  id: number;
  title: string;
  desc: string;
  status: TaskStatus;
  echeance: string;
}

export const COLUMNS: { id: TaskStatus; label: string; color: string; bg: string; dot: string }[] = [
  { id: "NON_COMMENCE", label: "À faire", color: "text-slate-400", bg: "bg-slate-50", dot: "bg-slate-300" },
  { id: "EN_COURS", label: "En cours", color: "text-blue-500", bg: "bg-blue-50", dot: "bg-blue-400" },
  { id: "EN_TEST", label: "En test", color: "text-amber-500", bg: "bg-amber-50", dot: "bg-amber-400" },
  { id: "VALIDE", label: "Validé", color: "text-emerald-500", bg: "bg-emerald-50", dot: "bg-emerald-400" },
];

export const mockTasks: Task[] = [
  { id: 1, title: "Créer la base de données", desc: "Configurer MySQL et les tables", status: "VALIDE", echeance: "2026-03-15" },
  { id: 2, title: "Développer l'API REST", desc: "Spring Boot endpoints CRUD", status: "EN_COURS", echeance: "2026-03-20" },
  { id: 3, title: "Intégrer le frontend", desc: "Connecter React avec le backend", status: "EN_TEST", echeance: "2026-03-25" },
  { id: 4, title: "Déployer l'application", desc: "Mise en production sur le serveur", status: "NON_COMMENCE", echeance: "2026-04-01" },
];
