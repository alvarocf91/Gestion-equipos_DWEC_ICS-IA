import mongoose from "mongoose";

const InformeSchema = new mongoose.Schema({
  id_jugador_mysql: Number,
  tipo: String,
  descripcion: String,
  gravedad: String,
  estado: String,
  metadatos: {
    zona: String,
    dias_baja: Number,
    tratamiento: String,
  },
  fecha_creacion: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Informe ||
  mongoose.model("Informe", InformeSchema);