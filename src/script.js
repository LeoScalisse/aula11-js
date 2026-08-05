// // localStorage.setItem('boas-vindas', 'Olá, Dev!');
// // localStorage.setItem('valido', true);

// let mensagem = localStorage.getItem('boas-vindas');
// console.log(`Mensagem vinda do localStorage' ${mensagem}`);

// let tipo = localStorage.getItem('valido');
// console.log(`O usuário é válido' ${tipo}`);


// sessionStorage.setItem('selecionados', [1,2,3]);

// let lista = sessionStorage.getItem('selecionados').split(',');
// console.log(selecionados)


// localStorage.removeItem('boas-vindas'); //Limpa o dado específico da chave 
// localStorage.clear(); // Limpa todos os dados
// sessionStorage.clear(); // Limpa a sessão

// const produto1 = {
//     id: 1, produto: 'Arroz'
// };
// localStorage.setItem('produto1', produto1);

// const produto2 ={
//     id:1, produto: 'Arroz'
// };
// const emJSON = JSON.stringify(produto2);
// localStorage.setItem('produto2', emJSON);

// const produto3 = JSON.parse(emJSON);
// console.log(produto3);

localStorage.clear();

const produtos = [
    {id: 1, produto: 'Arroz', preco: 125},
    { id: 2, produto: 'Macarrão', preco: 70},
    { id: 3, produto: 'Pão', preco: 50},
    { id: 4, produto: 'Pudim', preco: 100}
];

const armazenarLocal = (chave, valor) =>{
    localStorage.setItem(chave, valor)
};


//armazenar individualmente
for (const produto of produtos){
    armazenarLocal(produto.id, JSON.stringify(produto));
};

//armazena tudo junto
armazenarLocal('listaProdutos', JSON.stringify(produtos));

class Produto {
    constructor(obj){
        this.nome = obj.produto.toUpperCase();
        this.preco = Number((obj.preco));
    }
    somarICMS(){
        this.preco = this.preco * 1.21;
    }
};

const armazenados = JSON.parse(localStorage.getItem('listaProdutos'));
const produtosLista = [];

for (const objeto of armazenados){
    produtosLista.push(new Produto(objeto));
};

for (const objeto of produtosLista){
    objeto.somarICMS()
}

console.log(produtosLista);