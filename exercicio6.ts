function retornarElemento<T>(array: T[], index: number): T | undefined{
    return array[index];
}

const numeros = [43, 23, 36];
console.log(retornarElemento(numeros, 1)); 

const letras = ["l", "m", "n"]; 
console.log(retornarElemento(letras, 2)); 