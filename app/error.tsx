'use client';

// Build hash update: 2026-03-10-1142
import { useEffect } from 'react';
import { AlertTriangle, RefreshCcw } from 'lucide-react';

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
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] p-12 shadow-2xl text-center border border-slate-100">
        <div className="w-20 h-20 bg-amber-100 text-amber-600 rounded-3xl flex items-center justify-center mx-auto mb-8">
          <AlertTriangle size={40} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-4">Ops! Algo deu errado.</h2>
        <p className="text-slate-500 mb-10 leading-relaxed">
          Ocorreu um erro inesperado ao carregar a página. Por favor, tente atualizar.
        </p>
        <button
          onClick={() => reset()}
          className="w-full bg-slate-900 text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3"
        >
          <RefreshCcw size={20} />
          Tentar Novamente
        </button>
      </div>
    </div>
  );
}
