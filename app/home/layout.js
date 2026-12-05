import Link from "next/link";
import { createClient } from "../../lib/supabase/server";
import { logoutUsuario } from "../serverActions/usuarioActions";

export default async function HomeLayout({ children }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div>
      <header>
        <p>
          <strong>MINHA LOJA</strong>
        </p>
        <nav>
          <Link href="/home">Home</Link>{" "}
          {/* <Link href="/perfil">Perfil</Link> */}
          {user ? (
            <form action={logoutUsuario}>
              <button type="submit">Sair</button>
            </form>
          ) : (
            <Link href="/login">Entrar</Link>
          )}
        </nav>
      </header>

      <main>{children}</main>

      <footer>
        <p>Minha Loja - projeto de Programação Web</p>
      </footer>
    </div>
  );
}