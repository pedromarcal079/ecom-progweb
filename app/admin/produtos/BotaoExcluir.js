"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { excluirProduto } from "../../serverActions/produtoActions";

export default function BotaoExcluir({ id, nome }) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    async function handleClick() {
        if (!confirm(`Excluir o produto "${nome}"?`)) {
            return;
        }

        setIsLoading(true);
        const res = await excluirProduto(id);
        setIsLoading(false);

        if (res.error) {
            alert(res.error);
            return;
        }

        router.refresh();
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            disabled={isLoading}
            className="rounded-md border border-red-200 bg-red-50 px-3 py-1.5 font-medium text-red-700 hover:bg-red-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
            {isLoading ? "Excluindo..." : "Excluir"}
        </button>
    );
}
