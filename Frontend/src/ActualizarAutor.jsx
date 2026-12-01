import { useParams } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function ActualizarAutor(){
    const [nombre, setNombre] = useState("")
    const [nacionalidad, setNacionalidad] = useState("")
    const [fecha_nacimiento, setFechaNacimiento] = useState("")
    let {id} = useParams()
    let navigate = useNavigate()

    async function actualizar(){
        let respuesta = await fetch("http://localhost:3000/api/autores/actualizar/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre:nombre,
                nacionalidad:nacionalidad,
                fecha_nacimiento:fecha_nacimiento
            })
        })
        let res = await respuesta.json()
        alert(res.mensaje)
        navigate("/autores")
    }

    return(
        <div>
            <h1>Actualizar Autor</h1>
            <div>
                <input type="text" placeholder="escriba nombre" onChange={(e)=>setNombre(e.target.value)}></input>
                <input type="text" placeholder="escriba nacionalidad" onChange={(e)=>setNacionalidad(e.target.value)}></input>
                <input type="date" placeholder="escriba fecha nacimiento" onChange={(e)=>setFechaNacimiento(e.target.value)}></input>
                <button onClick={actualizar}>guardar</button>
            </div>
        </div>
    )
}

export default ActualizarAutor;