import Link from "next/link";

export default function AdminLayout({ children }) {
    return (
        <div>
            <aside>
                <p><strong>Painel admin</strong></p>
            </aside>

            <section>{children}</section>
        </div>
    );
}