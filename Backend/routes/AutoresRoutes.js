let express = require("express");
let AutoresController = require("../controllers/AutoresController");
let router = express.Router();

router.get("/listar", AutoresController.listar);
router.post("/registrar", AutoresController.registrar);
router.put("/actualizar/:id", AutoresController.actualizar);
router.delete("/eliminar/:id", AutoresController.eliminar);

module.exports = router;