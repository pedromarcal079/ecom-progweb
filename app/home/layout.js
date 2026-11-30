import Link from "next/link";

export const metadata = {
    title: "Minha Loja",
    description: "E-commerce de loja única",
};

export default function RootLayout({ children }) {
    return (
        <div>

            <header>MINHA LOJA</header>

            <main>{children}</main>

            <footer>

                <Link href="/home">Home</Link>  
                {/* <Link href="/perfil">Perfil</Link> */}

            </footer>
        </div>

    );
}