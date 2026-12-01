import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TablaPrestamos(){
    const [usuario_id, setUsuarioId] = useState("")
    const [libro_id, setLibroId] = useState("")
    const [fecha_prestamo, setFechaPrestamo] = useState("")
    const [fecha_devolucion, setFechaDevolucion] = useState("")
    const [estado, setEstado] = useState("")
    const [prestamos, setPrestamos] = useState([])
    const [usuarios, setUsuarios] = useState([])
    const [libros, setLibros] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{
        traerDatos()
        traerUsuarios()
        traerLibros()
    },[])

    async function traerDatos(){
        let respuesta = await fetch("http://localhost:3000/api/prestamos/listar")
        let datos = await respuesta.json()
        setPrestamos(datos)
    }

    async function traerUsuarios(){
        let respuesta = await fetch("http://localhost:3000/api/usuarios/listar")
        let datos = await respuesta.json()
        setUsuarios(datos)
    }

    async function traerLibros(){
        let respuesta = await fetch("http://localhost:3000/api/libros/listar")
        let datos = await respuesta.json()
        setLibros(datos)
    }

    async function guardar(){
        let respuesta = await fetch("http://localhost:3000/api/prestamos/registrar",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                usuario_id:usuario_id,
                libro_id:libro_id,
                fecha_prestamo:fecha_prestamo,
                fecha_devolucion:fecha_devolucion,
                estado:estado
            })
        })
        let datos = await respuesta.json()
        alert(datos.mensaje)
        traerDatos()
    }

    function llevarActualizar(id) {
        navigate("/actualizarprestamo/"+id)
    }

    async function eliminarPrestamo(id) {
        let respuesta = await fetch("http://localhost:3000/api/prestamos/eliminar/"+id, {
            method: 'DELETE'
        })
        let msj = await respuesta.json()
        alert(msj.mensaje)
        traerDatos()
    }

    return(
        <div>
            <h1>Gestion Prestamos</h1>
            <div>
                <select onChange={(e)=>setUsuarioId(e.target.value)}>
                    <option value="">Seleccione Usuario</option>
                    {usuarios.map((usu)=>(
                        <option key={usu.id} value={usu.id}>{usu.nombre}</option>
                    ))}
                </select>

                <select onChange={(e)=>setLibroId(e.target.value)}>
                    <option value="">Seleccione Libro</option>
                    {libros.map((lib)=>(
                        <option key={lib.id} value={lib.id}>{lib.titulo}</option>
                    ))}
                </select>

                <input type="date" placeholder="fecha prestamo" onChange={(e)=>setFechaPrestamo(e.target.value)}></input>
                <input type="date" placeholder="fecha devolucion" onChange={(e)=>setFechaDevolucion(e.target.value)}></input>
                <input type="text" placeholder="escriba estado" onChange={(e)=>setEstado(e.target.value)}></input>
                <button onClick={guardar}>guardar</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Usuario Id</th>
                        <th>Libro Id</th>
                        <th>Fecha Prestamo</th>
                        <th>Fecha Devolucion</th>
                        <th>Estado</th>
                        <th>eliminar</th>
                        <th>actualizar</th>
                    </tr>
                </thead>
                <tbody>
                    {prestamos.map((index)=>(
                        <tr>
                            <td>{index.id}</td>
                            <td>{index.usuario_id}</td>
                            <td>{index.libro_id}</td>
                            <td>{index.fecha_prestamo}</td>
                            <td>{index.fecha_devolucion}</td>
                            <td>{index.estado}</td>
                            <td><button onClick={()=>eliminarPrestamo(index.id)}>eliminar</button></td>
                            <td><button onClick={()=>llevarActualizar(index.id)}>actualizar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TablaPrestamos;