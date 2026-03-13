import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useMemo, useState } from "react";
import type { StudyDay } from "../../data/planoEstudos";
import { planoEstudos } from "../../data/planoEstudos";

const COMPLETED_KEY = "crefito_rs_completed_days";
const NOTES_KEY = "crefito_rs_notes";

type NotesMap = Record<number, string>;

function getColor(subject: string): string {
  if (subject.includes("Português")) return "bg-blue-50 border-blue-500";
  if (subject.includes("Matemática") || subject.includes("Raciocínio lógico")) return "bg-green-50 border-green-500";
  if (subject.includes("Informática")) return "bg-purple-50 border-purple-500";
  if (subject.includes("Direito") || subject.includes("Ética") || subject.includes("Legislação") || subject.includes("conselhos")) {
    return "bg-red-50 border-red-500";
  }
  if (subject.includes("Revisão")) return "bg-yellow-50 border-yellow-500";
  if (subject.includes("Simulado")) return "bg-slate-100 border-slate-500";
  return "bg-white border-slate-400";
}

export default function DayDetails() {
  const router = useRouter();
  const { id } = router.query;

  const dayId = Number(id);
  const day: StudyDay | undefined = useMemo(
    () => planoEstudos.find((item) => item.id === dayId),
    [dayId]
  );

  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const completedRaw = localStorage.getItem(COMPLETED_KEY);
    if (completedRaw) {
      try {
        const parsed = JSON.parse(completedRaw) as number[];
        if (Array.isArray(parsed)) setCompletedDays(parsed);
      } catch {
        setCompletedDays([]);
      }
    }

    const notesRaw = localStorage.getItem(NOTES_KEY);
    if (notesRaw) {
      try {
        const parsed = JSON.parse(notesRaw) as NotesMap;
        if (dayId && parsed[dayId]) setNotes(parsed[dayId]);
      } catch {
        setNotes("");
      }
    }
  }, [dayId]);

  const completed = completedDays.includes(dayId);

  const toggleCompletion = () => {
    const next = completed
      ? completedDays.filter((currentId) => currentId !== dayId)
      : [...completedDays, dayId];

    setCompletedDays(next);
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
  };

  const saveNotes = (value: string) => {
    setNotes(value);

    const notesRaw = localStorage.getItem(NOTES_KEY);
    let currentNotes: NotesMap = {};

    if (notesRaw) {
      try {
        currentNotes = JSON.parse(notesRaw) as NotesMap;
      } catch {
        currentNotes = {};
      }
    }

    currentNotes[dayId] = value;
    localStorage.setItem(NOTES_KEY, JSON.stringify(currentNotes));
  };

  if (!day) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 p-6">
        <div className="rounded-xl bg-white p-6 text-center shadow-sm">
          <p className="text-slate-700">Dia não encontrado.</p>
          <Link href="/" className="mt-4 inline-block font-semibold text-indigo-600 hover:text-indigo-800">
            Voltar ao plano
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-50 px-4 py-8">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="mb-5 inline-block text-sm font-semibold text-indigo-600 hover:text-indigo-800">
          ← Voltar ao plano
        </Link>

        <article className={`rounded-2xl border-l-4 p-6 shadow-sm ${getColor(day.subject)}`}>
          <p className="text-sm font-semibold text-slate-700">Dia {day.id}</p>
          <h1 className="mt-1 text-2xl font-extrabold text-slate-900">{day.subject}</h1>

          <section className="mt-5 rounded-xl bg-white p-4">
            <h2 className="text-sm font-semibold text-slate-600">Conteúdo do estudo</h2>
            <p className="mt-2 text-slate-800">{day.content}</p>
          </section>

          <section className="mt-5 rounded-xl bg-white p-4">
            <h2 className="text-sm font-semibold text-slate-600">Anotações</h2>
            <textarea
              value={notes}
              onChange={(event) => saveNotes(event.target.value)}
              placeholder="Escreva suas anotações deste dia..."
              className="mt-2 min-h-36 w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-800 outline-none focus:border-indigo-500"
            />
          </section>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-800">
              <input
                type="checkbox"
                checked={completed}
                onChange={toggleCompletion}
                className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              Concluído
            </label>

            <button
              type="button"
              onClick={toggleCompletion}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              {completed ? "Desmarcar conclusão" : "Marcar como concluído"}
            </button>
          </div>
        </article>
      </div>
    </main>
  );
}
