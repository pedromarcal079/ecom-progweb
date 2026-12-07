import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
            <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">Erro 404</p>
                <h1 className="mt-2 text-2xl font-semibold text-slate-900">Página não encontrada</h1>
                <p className="mt-2 text-sm text-slate-600">
                    A página que você procurou não existe ou foi movida.
                </p>
                <Link
                    href="/home"
                    className="mt-6 inline-flex rounded-md bg-emerald-600 px-4 py-2.5 font-medium text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                    Voltar para a home
                </Link>
            </div>
        </main>
    );
}
