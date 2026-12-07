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
        <form onSubmit={handleSubmit}>

            <label htmlFor="nome">Nome:</label>
            <input type="text" id="nome" name="nome" defaultValue={nome} required />

            <label htmlFor="email">Email:</label>
            <input type="email" id="email" value={email} readOnly />

            <button type="submit" disabled={is_loading}>
                {is_loading ? "Salvando..." : "Salvar alterações"}
            </button>

            {result?.error && <p style={{ color: "red" }}>{result.error}</p>}
            {result?.ok && <p style={{ color: "green" }}>Dados salvos com sucesso!</p>}

        </form>
    );
}