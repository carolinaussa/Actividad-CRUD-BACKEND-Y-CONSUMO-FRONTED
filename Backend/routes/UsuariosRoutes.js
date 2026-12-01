let express = require("express");
let UsuariosController = require("../controllers/UsuariosController");
let router = express.Router();

router.get("/listar", UsuariosController.listar);
router.post("/registrar", UsuariosController.registrar);
router.put("/actualizar/:id", UsuariosController.actualizar);
router.delete("/eliminar/:id", UsuariosController.eliminar);

module.exports = router;