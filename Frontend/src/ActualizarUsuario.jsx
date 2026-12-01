import { useParams } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

function ActualizarUsuario(){
    const [nombre, setNombre] = useState("")
    const [correo, setCorreo] = useState("")
    const [telefono, setTelefono] = useState("")
    const [estado, setEstado] = useState("")
    let {id} = useParams()
    let navigate = useNavigate()

    async function actualizar(){
        let respuesta = await fetch("http://localhost:3000/api/usuarios/actualizar/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre:nombre,
                correo:correo,
                telefono:telefono,
                estado:estado
            })
        })
        let res = await respuesta.json()
        alert(res.mensaje)
        navigate("/usuarios")
    }

    return(
        <div>
            <h1>Actualizar Usuario</h1>
            <div>
                <input type="text" placeholder="escriba nombre" onChange={(e)=>setNombre(e.target.value)}></input>
                <input type="text" placeholder="escriba correo" onChange={(e)=>setCorreo(e.target.value)}></input>
                <input type="text" placeholder="escriba telefono" onChange={(e)=>setTelefono(e.target.value)}></input>
                <input type="text" placeholder="escriba estado" onChange={(e)=>setEstado(e.target.value)}></input>
                <button onClick={actualizar}>guardar</button>
            </div>
        </div>
    )
}

export default ActualizarUsuario;