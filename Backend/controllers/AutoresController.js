let conectar = require("../conexion/db");

class AutoresController {
    listar = async (req, res) => {
        let [resultado] = await conectar.query("SELECT * FROM autores");
        return res.json(resultado);
    }

    registrar = async (req, res) => {
        let { nombre, nacionalidad, fecha_nacimiento } = req.body;
        let [respuesta] = await conectar.query(
            "INSERT INTO autores (nombre, nacionalidad, fecha_nacimiento) VALUES (?, ?, ?)",
            [nombre, nacionalidad, fecha_nacimiento]
        );
        return res.json({ mensaje: "Autor registrado correctamente", id: respuesta.insertId });
    }

    actualizar = async (req, res) => {
        let { id } = req.params;
        let { nombre, nacionalidad, fecha_nacimiento } = req.body;
        let [respuesta] = await conectar.query(
            "UPDATE autores SET nombre = ?, nacionalidad = ?, fecha_nacimiento = ? WHERE id = ?",
            [nombre, nacionalidad, fecha_nacimiento, id]
        );
        return res.json({ mensaje: "Autor actualizado correctamente" });
    }

    eliminar = async (req, res) => {
        let { id } = req.params;
        let [respuesta] = await conectar.query("DELETE FROM autores WHERE id = ?", [id]);
        return res.json({ mensaje: "Autor eliminado correctamente" });
    }
}

module.exports = new AutoresController();