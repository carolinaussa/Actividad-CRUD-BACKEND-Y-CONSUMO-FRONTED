let conectar = require("../conexion/db");

class PrestamosController {
    listar = async (req, res) => {
        let [resultado] = await conectar.query("SELECT * FROM prestamos");
        return res.json(resultado);
    }

    registrar = async (req, res) => {
        let { usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado } = req.body;
        let [respuesta] = await conectar.query(
            "INSERT INTO prestamos (usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado) VALUES (?, ?, ?, ?, ?)",
            [usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado]
        );
        return res.json({ mensaje: "Préstamo registrado correctamente", id: respuesta.insertId });
    }

    actualizar = async (req, res) => {
        let { id } = req.params;
        let { usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado } = req.body;
        let [respuesta] = await conectar.query(
            "UPDATE prestamos SET usuario_id = ?, libro_id = ?, fecha_prestamo = ?, fecha_devolucion = ?, estado = ? WHERE id = ?",
            [usuario_id, libro_id, fecha_prestamo, fecha_devolucion, estado, id]
        );
        return res.json({ mensaje: "Préstamo actualizado correctamente" });
    }

    eliminar = async (req, res) => {
        let { id } = req.params;
        let [respuesta] = await conectar.query("DELETE FROM prestamos WHERE id = ?", [id]);
        return res.json({ mensaje: "Préstamo eliminado correctamente" });
    }
}

module.exports = new PrestamosController();