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
        <button type="button" onClick={handleClick} disabled={isLoading}>
            {isLoading ? "Excluindo..." : "Excluir"}
        </button>
    );
}