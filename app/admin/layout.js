import Link from "next/link";
import { logoutUsuario } from "../serverActions/usuarioActions";

export default function AdminLayout({ children }) {
    return (
        <div>
            <aside>
                <p><strong>Painel admin</strong></p>

                <form action={logoutUsuario}>
                    <button type="submit">Sair</button>
                </form>
                
            </aside>

            <section>{children}</section>
        </div>
    );
}