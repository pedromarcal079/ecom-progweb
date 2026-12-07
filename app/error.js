"use client";

export default function Error({ reset }) {
    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
            <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-wide text-red-700">Algo deu errado</p>
                <h1 className="mt-2 text-2xl font-semibold text-slate-900">Ocorreu um erro inesperado</h1>
                <p className="mt-2 text-sm text-slate-600">
                    Tente novamente. Se o problema continuar, volte para a página inicial.
                </p>
                <button
                    type="button"
                    onClick={() => reset()}
                    className="mt-6 inline-flex rounded-md bg-emerald-600 px-4 py-2.5 font-medium text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                    Tentar de novo
                </button>
            </div>
        </main>
    );
}
