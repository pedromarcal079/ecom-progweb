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
        <div>
            <button type="button" onClick={handleClick} disabled={is_loading}>
                {is_loading ? "Excluindo..." : "Excluir minha conta"}
            </button>
            {erro && <p style={{ color: "red" }}>{erro}</p>}
        </div>
    );
}