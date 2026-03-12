import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        <div className="bg-emerald-100 text-emerald-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
          <span className="text-4xl font-black">404</span>
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-4">Página não encontrada</h1>
        <p className="text-slate-600 mb-10">
          Desculpe, a página que você está procurando não existe ou foi movida.
        </p>
        <Link 
          href="/"
          className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-xl shadow-emerald-500/20"
        >
          <ChevronLeft size={20} />
          Voltar para o Início
        </Link>
      </div>
    </div>
  );
}
