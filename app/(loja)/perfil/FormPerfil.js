"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { editarPerfil } from "../../serverActions/perfilActions";

export default function FormPerfil({ nome, email }) {
    const router = useRouter();
    const [result, setResult] = useState(null);
    const [is_loading, setIsLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        setIsLoading(true);
        const res = await editarPerfil(formData);
        setIsLoading(false);
        setResult(res);

        if (res?.ok) {
            router.refresh();
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="nome" className="mb-1 block text-sm font-medium text-slate-700">Nome</label>
                <input
                    type="text"
                    id="nome"
                    name="nome"
                    defaultValue={nome}
                    required
                    className="w-full rounded-md border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
            </div>

            <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    readOnly
                    className="w-full rounded-md border border-slate-200 bg-slate-100 px-3 py-2 text-slate-600"
                />
            </div>

            <button
                type="submit"
                disabled={is_loading}
                className="rounded-md bg-emerald-600 px-4 py-2.5 font-medium text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
            >
                {is_loading ? "Salvando..." : "Salvar alterações"}
            </button>

            {result?.error && <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{result.error}</p>}
            {result?.ok && <p className="rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">Dados salvos com sucesso!</p>}
        </form>
    );
}
