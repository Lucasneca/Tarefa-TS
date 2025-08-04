interface RespostaAPI<T> {
	dados: T;
	sucesso: boolean;
}

const resposta1: RespostaAPI<string> = {
    dados: "Ok",
    sucesso: true
};
const resposta2: RespostaAPI<number[]> = {
    dados: [4,5,6],
    sucesso: false
};

console.log(resposta1);
console.log(resposta2);