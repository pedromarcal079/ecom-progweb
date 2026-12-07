"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "../../lib/supabase/client";
import { logoutUsuario } from "../serverActions/usuarioActions";

export default function Cabecalho() {
    const [usuario, setUsuario] = useState(null);
    const [isAdmin, setIsAdmin] = useState(false);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const supabase = createClient();
        let ativo = true;

        async function carregarUsuario(user) {
            if (!user) {
                if (!ativo) {
                    return;
                }
                setUsuario(null);
                setIsAdmin(false);
                setCarregando(false);
                return;
            }

            const { data: perfil } = await supabase
                .from("perfis")
                .select("is_admin")
                .eq("id", user.id)
                .single();

            if (!ativo) {
                return;
            }

            setUsuario(user);
            setIsAdmin(perfil?.is_admin === true);
            setCarregando(false);
        }

        async function iniciar() {
            const { data: { user } } = await supabase.auth.getUser();
            await carregarUsuario(user);
        }

        iniciar();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            carregarUsuario(session?.user ?? null);
        });

        return () => {
            ativo = false;
            subscription.unsubscribe();
        };
    }, []);

    return (
        <header>
            <p>
                <strong>Minha Loja</strong>
            </p>

            <nav>
                <Link href="/home">Home</Link>

                {!carregando && usuario && (
                    <>
                        <Link href="/perfil">Perfil</Link>
                        {isAdmin && <Link href="/admin/produtos">Admin</Link>}
                        <form action={logoutUsuario}>
                            <button type="submit">Sair</button>
                        </form>
                    </>
                )}

                {!carregando && !usuario && (
                    <>
                        <Link href="/login">Entrar</Link>
                        <Link href="/cadastro">Cadastrar</Link>
                    </>
                )}
            </nav>
        </header>
    );
}
