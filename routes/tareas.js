const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const Tarea = require("../models/Tarea");

/* =========================
   GET - TODAS LAS TAREAS
========================= */

router.get("/", async (req, res) => {
  try {
    const tareas = await Tarea.find();
    res.json(tareas);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Error al obtener tareas"
    });
  }
});

/* =========================
   POST - CREAR TAREA
========================= */

router.post("/", async (req, res) => {
  try {
    const nuevaTarea = new Tarea({
      ...req.body
    });

    await nuevaTarea.save();

    res.json(nuevaTarea);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      mensaje: "Error al crear tarea"
    });
  }
});

/* =========================
   PUT - ACTUALIZAR TAREA
========================= */

router.put("/:id", async (req, res) => {
  try {
    const tarea = await Tarea.findByIdAndUpdate(
      req.params.id,
      {
        ...req.body,
        fechaActualizacion: new Date()
      },
      { new: true, runValidators: true }
    );

    if (!tarea) {
      return res.status(404).json({
        mensaje: "Tarea no encontrada"
      });
    }

    res.json(tarea);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      mensaje: "Error al actualizar tarea"
    });
  }
});

/* =========================
   PATCH - CAMBIAR ESTADO
========================= */

router.patch("/:id/toggle", async (req, res) => {
  try {

    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        mensaje: "ID de tarea inválido"
      });
    }

    const tarea = await Tarea.findById(id);

    if (!tarea) {
      return res.status(404).json({
        mensaje: "Tarea no encontrada"
      });
    }

    // Cambiar el estado de la tarea
    tarea.completada = !tarea.completada;

    // Actualizar fecha
    tarea.fechaActualizacion = new Date();

    await tarea.save();

    res.json({
      mensaje: "Estado actualizado correctamente",
      tarea
    });

  } catch (error) {

    console.error("Error al cambiar estado:", error);

    res.status(500).json({
      mensaje: "Error al cambiar estado de la tarea"
    });

  }
});

/* =========================
   DELETE - ELIMINAR TAREA
========================= */

router.delete("/:id", async (req, res) => {
  try {

    const tarea = await Tarea.findByIdAndDelete(req.params.id);

    if (!tarea) {
      return res.status(404).json({
        mensaje: "Tarea no encontrada"
      });
    }

    res.json({
      mensaje: "Tarea eliminada correctamente"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      mensaje: "Error al eliminar tarea"
    });

  }
});

module.exports = router;