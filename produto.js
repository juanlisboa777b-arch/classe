class Produto{
    constructor(nome, preco, estoque){
        this.nome = nome
        this.preco = preco
        this.estoque = estoque
    }
    repor(qtd){
        this.estoque += qtd
        console.log(`Estoque atualizado. Novo estoque: ${this.estoque}`)
    }   

    comprar(qtd){
        if (qtd > this.estoque){
            console.log(`Estoque insuficiente. Estoque atual: ${this.estoque}`)
            return
        }
        this.estoque -= qtd
        console.log(`Compra realizada. Estoque atual: ${this.estoque}`)
    }

    mostrarEstoque(){
        console.log(`Estoque atual de ${this.nome}: ${this.estoque}`)
    }
}

module.exports = Produto