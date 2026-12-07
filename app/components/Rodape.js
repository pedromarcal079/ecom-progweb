export default function Rodape() {
    const ano = new Date().getFullYear();

    return (
        <footer>
            <p>Minha Loja</p>
            <p>{ano}</p>
        </footer>
    );
}
