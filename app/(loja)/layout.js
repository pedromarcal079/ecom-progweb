import Cabecalho from "../components/Cabecalho";
import Rodape from "../components/Rodape";

export default function LojaLayout({ children }) {
    return (
        <>
            <Cabecalho />
            <main>{children}</main>
            <Rodape />
        </>
    );
}
