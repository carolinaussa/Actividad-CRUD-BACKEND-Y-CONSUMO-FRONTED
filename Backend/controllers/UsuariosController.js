let conectar = require("../conexion/db");

class UsuariosController {
    listar = async (req, res) => {
        let [resultado] = await conectar.query("SELECT * FROM usuarios");
        return res.json(resultado);
    }

    registrar = async (req, res) => {
        let { nombre, correo, telefono, estado } = req.body;
        let [respuesta] = await conectar.query(
            "INSERT INTO usuarios (nombre, correo, telefono, estado) VALUES (?, ?, ?, ?)",
            [nombre, correo, telefono, estado]
        );
        return res.json({ mensaje: "Usuario registrado correctamente", id: respuesta.insertId });
    }

    actualizar = async (req, res) => {
        let { id } = req.params;
        let { nombre, correo, telefono, estado } = req.body;
        let [respuesta] = await conectar.query(
            "UPDATE usuarios SET nombre = ?, correo = ?, telefono = ?, estado = ? WHERE id = ?",
            [nombre, correo, telefono, estado, id]
        );
        return res.json({ mensaje: "Usuario actualizado correctamente" });
    }

    eliminar = async (req, res) => {
        let { id } = req.params;
        let [respuesta] = await conectar.query("DELETE FROM usuarios WHERE id = ?", [id]);
        return res.json({ mensaje: "Usuario eliminado correctamente" });
    }
}

module.exports = new UsuariosController();