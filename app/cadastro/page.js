"use client";

import { cadastroUsuario } from "../serverActions/usuarioActions";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CadastroPage() {
    const router = useRouter();
    const [result, setResult] = useState(null);
    const [is_loading, setIsLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        setIsLoading(true);
        const res = await cadastroUsuario(formData);
        setIsLoading(false);
        setResult(res);

        if (res?.ok) {
            router.push("/home");
            router.refresh();
        }
    }

    return (

        <div>

            <form onSubmit={handleSubmit}>

                <label htmlFor="nome">Nome:</label>
                <input type="text" id="nome" name="nome" placeholder="Digite seu nome" required />

                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" placeholder="Digite seu email" required />

                <label htmlFor="senha">Senha:</label>
                <input type="password" id="senha" name="senha" placeholder="Escolha uma senha" minLength={6} required />


                <button type="submit" disabled={is_loading}>
                    {is_loading ? "Carregando..." : "Cadastrar"}
                </button>

            </form>

            <Link href="/login">Já tem uma conta? Faça login</Link>

            {result?.error && <p style={{ color: "red" }}>{result.error}</p>}

        </div>

    )

}