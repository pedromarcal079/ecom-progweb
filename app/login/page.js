"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUsuario } from "../serverActions/usuarioActions";
import Link from "next/link";

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [erro, setErro] = useState(null);

    async function handleSubmit(event) {
        event.preventDefault();
        setErro(null);
        setIsLoading(true);

        const formData = new FormData(event.target);
        const res = await loginUsuario(formData);

        setIsLoading(false);

        if (res.error) {
            setErro(res.error);
            return;
        }

        router.push(res.admin ? "/admin/produtos" : "/home");
        router.refresh();
    }

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
            <div className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <h1 className="text-2xl font-semibold text-slate-900">Entrar</h1>
                <p className="mt-1 text-sm text-slate-600">Acesse sua conta para continuar.</p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Digite seu email"
                            required
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>

                    <div>
                        <label htmlFor="senha" className="mb-1 block text-sm font-medium text-slate-700">Senha</label>
                        <input
                            type="password"
                            id="senha"
                            name="senha"
                            placeholder="Digite sua senha"
                            required
                            className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full rounded-md bg-emerald-600 px-4 py-2.5 font-medium text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
                    >
                        {isLoading ? "Carregando..." : "Entrar"}
                    </button>
                </form>

                <p className="mt-4 text-sm text-slate-600">
                    <Link href="/cadastro" className="font-medium text-emerald-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                        Não tem uma conta? Cadastre-se
                    </Link>
                </p>

                {erro && <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
            </div>
        </main>
    );
}
