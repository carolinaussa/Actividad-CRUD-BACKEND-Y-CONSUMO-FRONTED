let express = require("express");
let CategoriasController = require("../controllers/CategoriasController");
let router = express.Router();

router.get("/listar", CategoriasController.listar);
router.post("/registrar", CategoriasController.registrar);
router.put("/actualizar/:id", CategoriasController.actualizar);
router.delete("/eliminar/:id", CategoriasController.eliminar);

module.exports = router;