"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { excluirConta } from "../../serverActions/perfilActions";

export default function BotaoExcluirConta() {
    const router = useRouter();
    const [erro, setErro] = useState(null);
    const [is_loading, setIsLoading] = useState(false);

    async function handleClick() {
        const confirmou = confirm(
            "Tem certeza que deseja excluir sua conta? Você não poderá mais entrar com ela."
        );
        if (!confirmou) {
            return;
        }

        setIsLoading(true);
        const res = await excluirConta();
        setIsLoading(false);

        if (res?.error) {
            setErro(res.error);
            return;
        }

        router.push("/login");
        router.refresh();
    }

    return (
        <div className="space-y-3">
            <button
                type="button"
                onClick={handleClick}
                disabled={is_loading}
                className="rounded-md bg-red-600 px-4 py-2.5 font-medium text-white hover:bg-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
            >
                {is_loading ? "Excluindo..." : "Excluir minha conta"}
            </button>
            {erro && <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{erro}</p>}
        </div>
    );
}
