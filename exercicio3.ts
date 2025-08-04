interface Livro {
    titulo: string;
    autor: string;
    anoPublicacao: number;
}

function resumirLiivro(livro: Livro): string {
    return `O livro ${livro.titulo} foi escrito por ${livro.autor} em ${livro.anoPublicacao}.`;
}

const meuLivro = {
    titulo: 'Curso InJunior',
    autor: 'Lucas',
    anoPublicacao: 2025
};

const resumo = resumirLiivro(meuLivro);
console.log(resumo);
