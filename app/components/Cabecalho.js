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
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-lg font-semibold tracking-tight text-slate-900">
                    <strong>Minha Loja</strong>
                </p>

                <nav className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                    <Link href="/home" className="rounded text-slate-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                        Home
                    </Link>

                    {!carregando && usuario && (
                        <>
                            <Link href="/perfil" className="rounded text-slate-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                Perfil
                            </Link>
                            {isAdmin && (
                                <Link href="/admin/produtos" className="rounded text-slate-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                    Admin
                                </Link>
                            )}
                            <form action={logoutUsuario}>
                                <button type="submit" className="rounded bg-slate-100 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                    Sair
                                </button>
                            </form>
                        </>
                    )}

                    {!carregando && !usuario && (
                        <>
                            <Link href="/login" className="rounded text-slate-700 underline-offset-4 hover:text-emerald-700 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                Entrar
                            </Link>
                            <Link href="/cadastro" className="rounded bg-emerald-600 px-3 py-1.5 font-medium text-white hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                                Cadastrar
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
}
