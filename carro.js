class Carro {
    constructor (modelo, velocidadeinicial = 0) {
        this.modelo = modelo
        this.velocidade = velocidadeinicial
    }
    acelerar(){
        this.velocidade += 10
        console.log(`Acelerando... Velocidade atual: ${this.velocidade} km/h`)
    }
    frear(){
        if (this.velocidade <= 0){
            console.log(`O carro já está parado.`)
            return
        }
        this.velocidade -= 10
        console.log(`Freando... Velocidade atual: ${this.velocidade} km/h`)
    }
    mostrarVelocidadeAtual()
    {
        console.log(`Velocidade atual: ${this.velocidade} km/h`)
    }
}

module.exports = Carro