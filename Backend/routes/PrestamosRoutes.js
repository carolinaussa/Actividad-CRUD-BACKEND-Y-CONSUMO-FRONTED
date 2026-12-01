let express = require("express");
let PrestamosController = require("../controllers/PrestamosController");
let router = express.Router();

router.get("/listar", PrestamosController.listar);
router.post("/registrar", PrestamosController.registrar);
router.put("/actualizar/:id", PrestamosController.actualizar);
router.delete("/eliminar/:id", PrestamosController.eliminar);

module.exports = router;