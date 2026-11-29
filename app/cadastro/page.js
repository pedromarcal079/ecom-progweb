"use client";

export default function CadastroPage() {

    function handleSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const nome = formData.get('nome');
        const email = formData.get('email');
        const senha = formData.get('senha');

        console.log('Nome:', nome);
        console.log('Email:', email);
        console.log('Senha:', senha);

    }

    return (

        <div>

            <form onSubmit={handleSubmit}>

                <label htmlFor="nome">Nome:</label>
                <input type="text" id="nome" name="nome" placeholder="Digite seu nome" required />

                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" placeholder="Digite seu email" required />

                <label htmlFor="senha">Senha:</label>
                <input type="password" id="senha" name="senha" placeholder="Escolha uma senha" required />


                <button type="submit">Cadastrar</button>

            </form>

        </div>

    )

}