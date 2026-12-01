import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function ActualizarPrestamo(){
    const [usuario_id, setUsuarioId] = useState("")
    const [libro_id, setLibroId] = useState("")
    const [fecha_prestamo, setFechaPrestamo] = useState("")
    const [fecha_devolucion, setFechaDevolucion] = useState("")
    const [estado, setEstado] = useState("")
    const [usuarios, setUsuarios] = useState([])
    const [libros, setLibros] = useState([])
    let {id} = useParams()
    let navigate = useNavigate()

    useEffect(()=>{
        traerUsuarios()
        traerLibros()
    },[])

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

    async function actualizar(){
        let respuesta = await fetch("http://localhost:3000/api/prestamos/actualizar/"+id,{
            method:"PUT",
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
        let res = await respuesta.json()
        alert(res.mensaje)
        navigate("/prestamos")
    }

    return(
        <div>
            <h1>Actualizar Prestamo</h1>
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
                <button onClick={actualizar}>guardar</button>
            </div>
        </div>
    )
}

export default ActualizarPrestamo;