import Link from "next/link";

export default function AdminLayout({ children }) {
    return (
        <div>
            <aside>
                <p><strong>Painel admin</strong></p>
                <nav>
                    <Link href="/admin/produtos">Produtos</Link>{" "}
                    <Link href="/home">Voltar para a loja</Link>
                </nav>
            </aside>

            <section>{children}</section>
        </div>
    );
}