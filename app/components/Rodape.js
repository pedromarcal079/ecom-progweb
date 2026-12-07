export default function Rodape() {
    const ano = new Date().getFullYear();

    return (
        <footer className="border-t border-slate-200 bg-white">
            <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-slate-600 sm:flex-row">
                <p className="font-medium text-slate-700">Minha Loja</p>
                <p>{ano}</p>
            </div>
        </footer>
    );
}
