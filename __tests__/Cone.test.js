const Cone = require('../models/Cone.js')

describe('Testes da Versão 1.0.0 - Sólidos Geométricos', () => {
    test('Teste Unitário do Volume', () => {
        const cone = new Cone(3, 5)
        expect(cone.volume()).toBeCloseTo(47.1239, 4)
    })

    test('Teste Unitário da Área da Base', () => {
        // Ab = π.r²
        const cone = new Cone(2, 2)
        const resultado = 12.566
        expect(cone.calcularAreaBase()).toBeCloseTo(resultado, 3)
    })

    test('Teste Unitário da Geratriz', () => {
        // g² = h² + r²
        const cone = new Cone(2, 2)
        const resultado = 2.828
        expect(cone.calcularGeratriz()).toBeCloseTo(resultado, 3)
    })

    test('Teste Unitário da Área ', () => {
        // Al = π . r . g
        const cone = new Cone(2, 2)
        const resultado = 17.771
        expect(cone.calcularAreaLateral()).toBeCloseTo(resultado, 3)
    })
    
    test('Teste Unitário da Área Total', () => {
        // At = Ab + Al
        const cone = new Cone(2, 2)
        const resultado = 30.337
        expect(cone.calcularAreaTotal()).toBeCloseTo(resultado, 3)
})

    test('Teste Unitário do Volume', () => {
        // V = (1/3) . Ab . h
        const cone = new Cone(2, 2)
        const resultado = 8.377
        expect(cone.volume()).toBeCloseTo(resultado, 4)
    })
})