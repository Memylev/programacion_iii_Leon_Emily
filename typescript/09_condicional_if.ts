const potenciaOfensiva: number = 80;
const resistenciaBlindaje: number = 60;
const proximidad: number = 70;

const nivelAmenaza: number = potenciaOfensiva + resistenciaBlindaje + proximidad;

let clasificacion: "Baja" | "Media" | "Alta" | "Crítica";

if (nivelAmenaza < 100) {
    clasificacion = "Baja";
} else if (nivelAmenaza >= 100 && nivelAmenaza < 200) {
    clasificacion = "Media";
} else if (nivelAmenaza >= 200 && nivelAmenaza < 300) {
    clasificacion = "Alta";
} else {
    clasificacion = "Crítica";
}

console.log(` Nivel de amenaza: ${nivelAmenaza}, Clasificacion ${clasificacion}`);