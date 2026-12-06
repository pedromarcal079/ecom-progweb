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
        <div>
            <h1>Entrar</h1>

            <form onSubmit={handleSubmit}>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" placeholder="Digite seu email" required />

                <label htmlFor="senha">Senha:</label>
                <input type="password" id="senha" name="senha" placeholder="Digite sua senha" required />

                <button type="submit" disabled={isLoading}>
                    {isLoading ? "Carregando..." : "Entrar"}
                </button>
            </form>

            <Link href="/cadastro">Não tem uma conta? Cadastre-se</Link>

            {erro && <p style={{ color: "red" }}>{erro}</p>}
        </div>
    );
}