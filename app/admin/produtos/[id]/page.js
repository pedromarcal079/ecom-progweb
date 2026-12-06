import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "../../../../lib/supabase/server";
import FormProduto from "../FormProduto";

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
        <div>
            <h1>Editar produto</h1>

            <FormProduto produto={produto} categorias={categorias} />
        </div>
    );
}