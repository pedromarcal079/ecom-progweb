import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "../../../../lib/supabase/server";
import FormProduto from "../FormProduto";

export const metadata = {
    title: "Editar produto",
};

export default async function EditarProduto({ params }) {

    const { id } = await params;

    const supabase = await createClient();

    const { data: produto } = await supabase
        .from("produtos")
        .select("*")
        .eq("id", id)
        .single();

    if (!produto) {
        notFound();
    }

    const { data: categorias } = await supabase.from("categorias").select("*").order("nome");

    return (
        <div className="space-y-4">
            <div>
                <p className="mb-2">
                    <Link href="/admin/produtos" className="text-sm font-medium text-emerald-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                        ← Voltar
                    </Link>
                </p>
                <h1 className="text-2xl font-semibold text-slate-900">Editar produto</h1>
                <p className="mt-1 text-sm text-slate-600">Atualize as informações do produto.</p>
            </div>

            <FormProduto produto={produto} categorias={categorias} />
        </div>
    );
}
