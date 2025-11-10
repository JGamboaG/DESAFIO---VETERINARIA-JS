const { registrar, leer } = require('./operaciones.js')

const argumentos = process.argv.slice(2)
const operacion = argumentos[0]

switch (operacion) {
  case "registrar":
    if(argumentos.slice(1) < 5){
      console.log("Faltan argumentos.")
      console.log("node index.js registrar <nombre> <edad> <tipo> <color> <enfermedad>")
      break;
    }
    registrar(argumentos.slice(1))
    break

  case "leer":
    leer()
    break

  default:
    console.log("Operación no válida.")
  }
