let conectar = require("../conexion/db");

class CategoriasController {
    listar = async (req, res) => {
        let [resultado] = await conectar.query("SELECT * FROM categorias");
        return res.json(resultado);
    }

    registrar = async (req, res) => {
        let { nombre, descripcion } = req.body;
        let [respuesta] = await conectar.query(
            "INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)",
            [nombre, descripcion]
        );
        return res.json({ mensaje: "Categoría registrada correctamente", id: respuesta.insertId });
    }

    actualizar = async (req, res) => {
        let { id } = req.params;
        let { nombre, descripcion } = req.body;
        let [respuesta] = await conectar.query(
            "UPDATE categorias SET nombre = ?, descripcion = ? WHERE id = ?",
            [nombre, descripcion, id]
        );
        return res.json({ mensaje: "Categoría actualizada correctamente" });
    }

    eliminar = async (req, res) => {
        let { id } = req.params;
        let [respuesta] = await conectar.query("DELETE FROM categorias WHERE id = ?", [id]);
        return res.json({ mensaje: "Categoría eliminada correctamente" });
    }
}

module.exports = new CategoriasController();