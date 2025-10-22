class CalculadoraSimples {
    somar(a, b) {
        console.log(`resultado da soma ${a + b}`)
    }

    subtrair(a, b) {
        console.log(`resultado da subtração ${a - b}`)
    }

    dividir(a, b) {
        if (b === 0) {
            console.log('Erro: Divisão por zero não é permitida.')
            return (a/b)
        }
        console.log(`resultado da divisão ${a / b}`)
    }

    multiplicar(a, b) {
        console.log(`resultado da multiplicação ${a * b}`)
    }
}

module.exports = CalculadoraSimples 