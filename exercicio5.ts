type Genero = 'Masculino' | 'Feminino';

interface Pessoa {
    nome: string,
    idade: string,
    genero: Genero,
}

function apresentarPessoa(pessoa: Pessoa): string {
    return `Nome: ${pessoa.nome}, Idade: ${pessoa.idade}, Gênero: ${pessoa.genero}`;
}

const pessoa1: Pessoa = {
    nome: 'Lucas',
    idade: '19',
    genero: 'Masculino'
};

console.log(apresentarPessoa(pessoa1));

