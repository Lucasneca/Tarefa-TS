type StatusRequisicao = 'Erro' | 'Sucesso' | 'Carregando';

function mostrarMensagemStatus(status: StatusRequisicao) {
    switch (status) {
        case 'Erro':
            console.log('Ocorreu um erro na requisição.');
            break;
        case 'Sucesso':
            console.log('A requisição foi um sucesso.');
            break;
        case 'Carregando':
            console.log('Aguarde... carregando dados.');
            break;
    }
}
mostrarMensagemStatus('Carregando'); 