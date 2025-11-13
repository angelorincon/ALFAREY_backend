import mongoose from "mongoose";

const mensajeSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    correo: { type: String, required: true },
    celular: { type: String, required: true },
    mensaje: { type: String, required: true },
  },
  { timestamps: true }
);

const Mensaje = mongoose.model("Mensaje", mensajeSchema);
export default Mensaje;

