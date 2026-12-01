import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TablaCategorias(){
    const [nombre, setNombre] = useState("")
    const [descripcion, setDescripcion] = useState("")
    const [categorias, setCategorias] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{
        traerDatos()
    },[])

    async function traerDatos(){
        let respuesta = await fetch("http://localhost:3000/api/categorias/listar")
        let datos = await respuesta.json()
        setCategorias(datos)
    }

    async function guardar(){
        let respuesta = await fetch("http://localhost:3000/api/categorias/registrar",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                nombre:nombre,
                descripcion:descripcion
            })
        })
        let datos = await respuesta.json()
        alert(datos.mensaje)
        traerDatos()
    }

    function llevarActualizar(id) {
        navigate("/actualizarcategoria/"+id)
    }

    async function eliminarCategoria(id) {
        let respuesta = await fetch("http://localhost:3000/api/categorias/eliminar/"+id, {
            method: 'DELETE'
        })
        let msj = await respuesta.json()
        alert(msj.mensaje)
        traerDatos()
    }

    return(
        <div>
            <h1>Gestion Categorias</h1>
            <div>
                <input type="text" placeholder="escriba nombre" onChange={(e)=>setNombre(e.target.value)}></input>
                <input type="text" placeholder="escriba descripcion" onChange={(e)=>setDescripcion(e.target.value)}></input>
                <button onClick={guardar}>guardar</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Nombre</th>
                        <th>Descripcion</th>
                        <th>eliminar</th>
                        <th>actualizar</th>
                    </tr>
                </thead>
                <tbody>
                    {categorias.map((index)=>(
                        <tr>
                            <td>{index.id}</td>
                            <td>{index.nombre}</td>
                            <td>{index.descripcion}</td>
                            <td><button onClick={()=>eliminarCategoria(index.id)}>eliminar</button></td>
                            <td><button onClick={()=>llevarActualizar(index.id)}>actualizar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TablaCategorias;