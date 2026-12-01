let conectar = require("../conexion/db");

class LibrosController {
    listar = async (req, res) => {
        let [resultado] = await conectar.query("SELECT * FROM libros");
        return res.json(resultado);
    }

    registrar = async (req, res) => {
        let { titulo, anio_publicacion, cantidad, autor_id, categoria_id } = req.body;
        let [respuesta] = await conectar.query(
            "INSERT INTO libros (titulo, anio_publicacion, cantidad, autor_id, categoria_id) VALUES (?, ?, ?, ?, ?)",
            [titulo, anio_publicacion, cantidad, autor_id, categoria_id]
        );
        return res.json({ mensaje: "Libro registrado correctamente", id: respuesta.insertId });
    }

    actualizar = async (req, res) => {
        let { id } = req.params;
        let { titulo, anio_publicacion, cantidad, autor_id, categoria_id } = req.body;
        let [respuesta] = await conectar.query(
            "UPDATE libros SET titulo = ?, anio_publicacion = ?, cantidad = ?, autor_id = ?, categoria_id = ? WHERE id = ?",
            [titulo, anio_publicacion, cantidad, autor_id, categoria_id, id]
        );
        return res.json({ mensaje: "Libro actualizado correctamente" });
    }

    eliminar = async (req, res) => {
        let { id } = req.params;
        let [respuesta] = await conectar.query("DELETE FROM libros WHERE id = ?", [id]);
        return res.json({ mensaje: "Libro eliminado correctamente" });
    }
}

module.exports = new LibrosController();