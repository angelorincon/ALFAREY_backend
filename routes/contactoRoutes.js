import express from "express";
import Mensaje from "../models/mensaje.js";

const router = express.Router();

// Ruta para guardar un mensaje
router.post("/", async (req, res) => {
  try {
    const { nombre, correo, celular, mensaje } = req.body;

    if (!nombre || !correo || !celular || !mensaje) {
      return res.status(400).json({ message: "Todos los campos son obligatorios" });
    }

    const nuevoMensaje = new Mensaje({ nombre, correo, celular, mensaje });
    await nuevoMensaje.save();

    res.status(200).json({ message: "Mensaje guardado correctamente" });
  } catch (error) {
    console.error("Error al guardar el mensaje:", error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
});

export default router;

