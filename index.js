const Cone = require('./models/Cone')   

const cone = new Cone(2,2)

const areaBase = cone.calcularAreaBase()
const areaLateral = cone.calcularAreaLateral()
console.log('Área da Base:', areaBase.toFixed(3))
console.log('Área Lateral:', areaLateral.toFixed(3))
const areaTotal = cone.calcularAreaTotal()
const volume = cone.calcularVolume()
console.log('Área Total:', areaTotal.toFixed(3))
console.log('Volume:', volume.toFixed(3))

