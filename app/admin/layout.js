import Link from "next/link";
import { logoutUsuario } from "../serverActions/usuarioActions";

export const metadata = {
    title: {
        default: "Painel admin - Minha Loja",
        template: "%s - Admin - Minha Loja",
    },
};

export default function AdminLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:flex-row">
                <aside className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:w-64 md:self-start">
                    <p className="text-lg font-semibold text-slate-900"><strong>Painel admin</strong></p>
                    <p className="mt-1 text-sm text-slate-600">Gerencie os produtos da loja.</p>

                    <nav className="mt-4 flex flex-col gap-2 text-sm">
                        <Link href="/admin/produtos" className="rounded px-3 py-2 font-medium text-slate-700 hover:bg-slate-100 hover:text-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                            Produtos
                        </Link>
                        <Link href="/home" className="rounded px-3 py-2 font-medium text-slate-700 hover:bg-slate-100 hover:text-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                            Ver loja
                        </Link>
                    </nav>

                    <form action={logoutUsuario} className="mt-4 border-t border-slate-200 pt-4">
                        <button type="submit" className="w-full rounded-md bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                            Sair
                        </button>
                    </form>
                </aside>

                <section className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-6">{children}</section>
            </div>
        </div>
    );
}
