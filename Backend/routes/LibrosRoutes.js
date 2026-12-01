let express = require("express");
let LibrosController = require("../controllers/LibrosController");
let router = express.Router();

router.get("/listar", LibrosController.listar);
router.post("/registrar", LibrosController.registrar);
router.put("/actualizar/:id", LibrosController.actualizar);
router.delete("/eliminar/:id", LibrosController.eliminar);

module.exports = router;