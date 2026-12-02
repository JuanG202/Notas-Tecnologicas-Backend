const express = require("express");
const router = express.Router();
const Tarea = require("../models/Tarea");

/* =========================
   GET - TODAS LAS TAREAS
========================= */
router.get("/", async (req, res) => {
  try {
    const tareas = await Tarea.find();
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al obtener tareas" });
  }
});

/* =========================
   POST - CREAR TAREA
========================= */
router.post("/", async (req, res) => {
  try {
    const nuevaTarea = new Tarea({
      ...req.body,
     
    });

    await nuevaTarea.save();
    res.json(nuevaTarea);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al crear tarea" });
  }
});

/* =========================
   PUT - ACTUALIZAR TAREA
========================= */
router.put("/:id", async (req, res) => {
  try {
    const tarea = await Tarea.findByIdAndUpdate(
      req.params.id,
      { ...req.body, fechaActualizacion: new Date() },
      { new: true }
    );

    if (!tarea) {
      return res.status(404).json({ mensaje: "Tarea no encontrada" });
    }

    res.json(tarea);
  } catch (error) {
    res.status(500).json({ mensaje: "Error al actualizar tarea" });
  }
});

/* =========================
   DELETE - ELIMINAR TAREA
========================= */
router.delete("/:id", async (req, res) => {
  try {
    const tarea = await Tarea.findByIdAndDelete(req.params.id);

    if (!tarea) {
      return res.status(404).json({ mensaje: "Tarea no encontrada" });
    }

    res.json({ mensaje: "Tarea eliminada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al eliminar tarea" });
  }
});


module.exports = router;
