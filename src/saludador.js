function obtenerSaludo(nombre, hora, genero, edad, idioma) {
  let saludoBase = "";
  
  if (idioma === "en") {
    if (hora >= 0 && hora < 12) saludoBase = "Good morning";
    else if (hora >= 12 && hora < 18) saludoBase = "Good afternoon";
    else saludoBase = "Good evening";
  } else {
    if (hora >= 0 && hora < 12) saludoBase = "Buenos días";
    else if (hora >= 12 && hora < 18) saludoBase = "Buenas tardes";
    else saludoBase = "Buenas noches";
  }

  let tratamiento = "";
  if (edad > 30) {
    if (idioma === "en") {
      tratamiento = genero === "M" ? "Mr. " : "Mrs. ";
    } else {
      tratamiento = genero === "M" ? "Sr. " : "Sra. ";
    }
  }

  if (!nombre) {
    return saludoBase;
  }

  return `${saludoBase} ${tratamiento}${nombre}`;
}

export default obtenerSaludo;