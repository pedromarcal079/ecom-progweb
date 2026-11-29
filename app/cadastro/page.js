"use client";

import { cadastroUsuario } from "../serverActions/usuarioActions";
import { useState } from "react";
import Link from "next/link";

export default function CadastroPage() {
    const [result, setResult] = useState(null);

    async function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const res = await cadastroUsuario(formData);
        setResult(res);
    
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


                <button type="submit">Cadastrar</button>

            </form>

            <Link href="/login">Já tem uma conta? Faça login</Link>

            {result?.error && <p style={{ color: "red" }}>{result.error}</p>}
            {result?.ok && <p style={{ color: "green" }}>Conta criada com sucesso!</p>}

        </div>

    )

}