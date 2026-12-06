import { redirect } from "next/navigation";
import { createClient } from "../lib/supabase/server";

export default async function Raiz() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
        const { data: perfil } = await supabase
            .from("perfis")
            .select("is_admin")
            .eq("id", user.id)
            .single();

        if (perfil?.is_admin) {
            redirect("/admin/produtos");
        }
    }

    redirect("/home");
}