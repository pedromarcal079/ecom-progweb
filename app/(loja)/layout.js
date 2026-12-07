import Cabecalho from "../components/Cabecalho";
import Rodape from "../components/Rodape";

export const metadata = {
    title: {
        default: "Minha Loja",
        template: "%s - Minha Loja",
    },
};

export default function LojaLayout({ children }) {
    return (
        <div className="flex min-h-screen flex-col">
            <Cabecalho />
            <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
            <Rodape />
        </div>
    );
}
