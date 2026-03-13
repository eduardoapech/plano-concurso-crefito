import Head from "next/head";
import { useEffect, useMemo, useState } from "react";
import ProgressBar from "../components/ProgressBar";
import StudyCard from "../components/StudyCard";
import { planoEstudos } from "../data/planoEstudos";

const COMPLETED_KEY = "crefito_rs_completed_days";
const NOTES_KEY = "crefito_rs_notes";

export default function Home() {
  const [completedDays, setCompletedDays] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(COMPLETED_KEY);
    if (!stored) return;

    try {
      const parsed = JSON.parse(stored) as number[];
      if (Array.isArray(parsed)) setCompletedDays(parsed);
    } catch {
      setCompletedDays([]);
    }
  }, []);

  const progress = useMemo(() => {
    if (!planoEstudos.length) return 0;
    return (completedDays.length / planoEstudos.length) * 100;
  }, [completedDays]);

  const groupedByWeek = useMemo(() => {
    const groups: Record<number, typeof planoEstudos> = {};
    for (const day of planoEstudos) {
      if (!groups[day.week]) groups[day.week] = [];
      groups[day.week].push(day);
    }
    return groups;
  }, []);

  const toggleDayCompletion = (dayId: number) => {
    const next = completedDays.includes(dayId)
      ? completedDays.filter((id) => id !== dayId)
      : [...completedDays, dayId];

    setCompletedDays(next);
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(next));
  };

  const resetProgress = () => {
    setCompletedDays([]);
    localStorage.removeItem(COMPLETED_KEY);
    localStorage.removeItem(NOTES_KEY);
  };

  return (
    <>
      <Head>
        <title>Plano de Estudos – Concurso CREFITO</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-50 px-4 py-8">
        <div className="mx-auto max-w-6xl">
          <header className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
            <h1 className="text-2xl font-extrabold text-slate-900 md:text-3xl">Plano de Estudos – Concurso CREFITO</h1>
            <p className="mt-2 text-sm text-slate-600">Planner de 28 dias para organização dos seus estudos.</p>

            <div className="mt-5">
              <ProgressBar progress={progress} />
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700">
                {completedDays.length} de {planoEstudos.length} dias concluídos
              </span>
              <button
                type="button"
                onClick={resetProgress}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Resetar progresso
              </button>
            </div>
          </header>

          <section className="mt-8 space-y-8">
            {Object.entries(groupedByWeek)
              .sort(([weekA], [weekB]) => Number(weekA) - Number(weekB))
              .map(([week, days]) => (
                <div key={week}>
                  <h2 className="mb-4 text-xl font-bold text-slate-800">Semana {week}</h2>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {days.map((day) => (
                      <StudyCard
                        key={day.id}
                        day={day}
                        completed={completedDays.includes(day.id)}
                        onToggle={toggleDayCompletion}
                      />
                    ))}
                  </div>
                </div>
              ))}
          </section>
        </div>
      </main>
    </>
  );
}
