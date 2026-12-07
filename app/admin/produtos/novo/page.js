import Link from "next/link";
import { createClient } from "../../../../lib/supabase/server";
import FormProduto from "../FormProduto";

export const metadata = {
    title: "Novo produto",
};

export default async function NovoProduto() {
    const supabase = await createClient();
    const { data: categorias } = await supabase.from("categorias").select("*").order("nome");

    return (
        <div className="space-y-4">
            <div>
                <p className="mb-2">
                    <Link href="/admin/produtos" className="text-sm font-medium text-emerald-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600">
                        ← Voltar
                    </Link>
                </p>
                <h1 className="text-2xl font-semibold text-slate-900">Novo produto</h1>
                <p className="mt-1 text-sm text-slate-600">Preencha os dados para cadastrar um produto.</p>
            </div>

            <FormProduto categorias={categorias} />
        </div>
    );
}
