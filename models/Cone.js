class Cone {
    constructor(raio, altura, geratriz){
        this.raio = raio
        this.altura = altura
        this.geratriz = geratriz
    }

    // Método para calcular o volume do cone
    calcularAreaBase() {
        return Math.PI * this.raio * this.raio
    }

    // Método para calcular a área da superfície do cone
    calcularGeratriz() {
        return this.geratriz = Math.sqrt((this.altura * this.altura) + (this.raio * this.raio))
    }

    calcularAreaLateral(){
        return Math.PI * this.raio * this.calcularGeratriz()
    }

    calcularAreaTotal(){
        return Math.PI * this.raio * (this.raio + this.calcularGeratriz())
    }

    calcularVolume(){
        return (1/3) * Math.PI * this.raio * this.raio * this.altura
    }
}

module.exports = Cone