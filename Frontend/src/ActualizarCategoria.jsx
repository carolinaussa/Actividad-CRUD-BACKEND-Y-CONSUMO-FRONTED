import { useParams } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function ActualizarCategoria(){
    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    let {id} = useParams()
    let navigate = useNavigate()

    async function actualizar(){
        let respuesta = await fetch("http://localhost:3000/api/categorias/actualizar/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre:nombre,
                descripcion:descripcion
            })
        })
        let res = await respuesta.json()
        alert(res.mensaje)
        navigate("/categorias")
    }

    return(
        <div>
            <h1>Actualizar Categoria</h1>
            <div>
                <input type="text" placeholder="escriba nombre" onChange={(e)=>setNombre(e.target.value)}></input>
                <input type="text" placeholder="escriba descripcion" onChange={(e)=>setDescripcion(e.target.value)}></input>
                <button onClick={actualizar}>guardar</button>
            </div>
        </div>
    )
}

export default ActualizarCategoria;