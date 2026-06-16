'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-50">
      <div className="bg-white p-12 rounded-[40px] shadow-xl border border-slate-100 text-center max-w-md">
        <h2 className="text-3xl font-black text-slate-900 mb-4">Algo deu errado!</h2>
        <p className="text-slate-600 mb-8">Ocorreu um erro ao carregar esta página.</p>
        <button
          onClick={() => reset()}
          className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all"
        >
          Tentar novamente
        </button>
      </div>
    </div>
  );
}
