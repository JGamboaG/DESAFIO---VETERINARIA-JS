const fs = require('fs')

const archivo = "./citas.json"

const leerArchivo = () =>{
  try{
    const data = JSON.parse(fs.readFileSync(archivo, "utf8"))
    return data
  } catch (error) {
    console.error('[Read File] =>', error)
  }
}

const leer = () => {
  const registros = leerArchivo()
  console.log(registros)
}

const registrar = (argumentos) => {
  const [nombre, edad, tipo, color, enfermedad] = argumentos

  const registros = leerArchivo()

  const nuevoRegistro = {
    nombre,
    edad,
    tipo,
    color,
    enfermedad,
  }

  registros.push(nuevoRegistro)
  fs.writeFileSync(archivo, JSON.stringify(registros, null, 2), "utf8");
}

module.exports = { leer, registrar }