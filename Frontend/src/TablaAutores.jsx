import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TablaAutores(){
    const [nombre, setNombre] = useState("")
    const [nacionalidad, setNacionalidad] = useState("")
    const [fecha_nacimiento, setFechaNacimiento] = useState("")
    const [autores, setAutores] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{
        traerDatos()
    },[])

    async function traerDatos(){
        let respuesta = await fetch("http://localhost:3000/api/autores/listar")
        let datos = await respuesta.json()
        setAutores(datos)
    }

    async function guardar(){
        let respuesta = await fetch("http://localhost:3000/api/autores/registrar",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre:nombre,
                nacionalidad:nacionalidad,
                fecha_nacimiento:fecha_nacimiento
            })
        })
        let datos = await respuesta.json()
        alert(datos.mensaje)
        traerDatos()
    }

    function llevarActualizar(id) {
        navigate("/actualizarautor/"+id)
    }

    async function eliminarAutor(id) {
        let respuesta = await fetch("http://localhost:3000/api/autores/eliminar/"+id, {
            method: 'DELETE'
        })
        let msj = await respuesta.json()
        alert(msj.mensaje)
        traerDatos()
    }

    return(
        <div>
            <h1>Gestion Autores</h1>
            <div>
                <input type="text" placeholder="escriba nombre" onChange={(e)=>setNombre(e.target.value)}></input>
                <input type="text" placeholder="escriba nacionalidad" onChange={(e)=>setNacionalidad(e.target.value)}></input>
                <input type="date" placeholder="escriba fecha nacimiento" onChange={(e)=>setFechaNacimiento(e.target.value)}></input>
                <button onClick={guardar}>guardar</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Nacionalidad</th>
                        <th>Fecha Nacimiento</th>
                        <th>eliminar</th>
                        <th>actualizar</th>
                    </tr>
                </thead>
                <tbody>
                    {autores.map((index)=>(
                        <tr>
                            <td>{index.id}</td>
                            <td>{index.nombre}</td>
                            <td>{index.nacionalidad}</td>
                            <td>{index.fecha_nacimiento}</td>
                            <td><button onClick={()=>eliminarAutor(index.id)}>eliminar</button></td>
                            <td><button onClick={()=>llevarActualizar(index.id)}>actualizar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TablaAutores;