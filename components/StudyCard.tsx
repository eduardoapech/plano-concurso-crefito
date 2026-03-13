import Link from "next/link";
import type { StudyDay } from "../data/planoEstudos";

type StudyCardProps = {
  day: StudyDay;
  completed: boolean;
  onToggle: (dayId: number) => void;
};

function getSubjectColor(subject: string): string {
  if (subject.includes("Português")) return "border-blue-500 bg-blue-50";
  if (subject.includes("Matemática") || subject.includes("Raciocínio lógico")) return "border-green-500 bg-green-50";
  if (subject.includes("Informática")) return "border-purple-500 bg-purple-50";
  if (subject.includes("Direito") || subject.includes("Ética") || subject.includes("Legislação") || subject.includes("conselhos")) {
    return "border-red-500 bg-red-50";
  }
  if (subject.includes("Revisão")) return "border-yellow-500 bg-yellow-50";
  if (subject.includes("Simulado")) return "border-slate-500 bg-slate-100";
  return "border-slate-400 bg-white";
}

export default function StudyCard({ day, completed, onToggle }: StudyCardProps) {
  return (
    <article className={`rounded-xl border-l-4 p-4 shadow-sm transition hover:shadow-md ${getSubjectColor(day.subject)}`}>
      <Link href={`/dia/${day.id}`} className="block">
        <p className="text-sm font-semibold text-slate-700">Dia {day.id}</p>
        <h3 className="mt-1 text-lg font-bold text-slate-900">{day.subject}</h3>
        <p className="mt-2 text-sm text-slate-700">{day.content}</p>
      </Link>

      <div className="mt-4 flex items-center justify-between gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-800">
          <input
            type="checkbox"
            checked={completed}
            onChange={() => onToggle(day.id)}
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          Concluído
        </label>

        <button
          type="button"
          onClick={() => onToggle(day.id)}
          className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Concluir estudo
        </button>
      </div>
    </article>
  );
}
