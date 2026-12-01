import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TablaUsuarios(){
    const [nombre, setNombre] = useState("")
    const [correo, setCorreo] = useState("")
    const [telefono, setTelefono] = useState("")
    const [estado, setEstado] = useState("")
    const [usuarios, setUsuarios] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{
        traerDatos()
    },[])

    async function traerDatos(){
        let respuesta = await fetch("http://localhost:3000/api/usuarios/listar")
        let datos = await respuesta.json()
        setUsuarios(datos)
    }

    async function guardar(){
        let respuesta = await fetch("http://localhost:3000/api/usuarios/registrar",{
            method:"POST",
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
        let datos = await respuesta.json()
        alert(datos.mensaje)
        traerDatos()
    }

    function llevarActualizar(id) {
        navigate("/actualizarusuario/"+id)
    }

    async function eliminarUsuarios(id) {
        let respuesta = await fetch("http://localhost:3000/api/usuarios/eliminar/"+id, {
            method: 'DELETE'
        })
        let msj = await respuesta.json()
        alert(msj.mensaje)
        traerDatos()
    }

    return(
        <div>
            <h1>Gestion Usuarios</h1>
            <div>
                <input type="text" placeholder="escriba nombre" onChange={(e)=>setNombre(e.target.value)}></input>
                <input type="text" placeholder="escriba correo" onChange={(e)=>setCorreo(e.target.value)}></input>
                <input type="text" placeholder="escriba telefono" onChange={(e)=>setTelefono(e.target.value)}></input>
                <input type="text" placeholder="escriba estado" onChange={(e)=>setEstado(e.target.value)}></input>
                <button onClick={guardar}>guardar</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Telefono</th>
                        <th>Estado</th>
                        <th>eliminar</th>
                        <th>actualizar</th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map((index)=>(
                        <tr>
                            <td>{index.id}</td>
                            <td>{index.nombre}</td>
                            <td>{index.correo}</td>
                            <td>{index.telefono}</td>
                            <td>{index.estado}</td>
                            <td><button onClick={()=>eliminarUsuarios(index.id)}>eliminar</button></td>
                            <td><button onClick={()=>llevarActualizar(index.id)}>actualizar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TablaUsuarios;