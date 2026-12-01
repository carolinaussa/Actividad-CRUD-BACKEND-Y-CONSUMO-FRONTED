import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TablaLibros(){
    const [titulo, setTitulo] = useState("")
    const [anio_publicacion, setAnioPublicacion] = useState("")
    const [cantidad, setCantidad] = useState("")
    const [autor_id, setAutorId] = useState("")
    const [categoria_id, setCategoriaId] = useState("")
    const [libros, setLibros] = useState([])
    const [autores, setAutores] = useState([])
    const [categorias, setCategorias] = useState([])
    const navigate = useNavigate()

    useEffect(()=>{
        traerDatos()
        traerAutores()
        traerCategorias()
    },[])

    async function traerDatos(){
        let respuesta = await fetch("http://localhost:3000/api/libros/listar")
        let datos = await respuesta.json()
        setLibros(datos)
    }

    async function traerAutores(){
        let respuesta = await fetch("http://localhost:3000/api/autores/listar")
        let datos = await respuesta.json()
        setAutores(datos)
    }

    async function traerCategorias(){
        let respuesta = await fetch("http://localhost:3000/api/categorias/listar")
        let datos = await respuesta.json()
        setCategorias(datos)
    }

    async function guardar(){
        let respuesta = await fetch("http://localhost:3000/api/libros/registrar",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                titulo:titulo,
                anio_publicacion:anio_publicacion,
                cantidad:cantidad,
                autor_id:autor_id,
                categoria_id:categoria_id
            })
        })
        let datos = await respuesta.json()
        alert(datos.mensaje)
        traerDatos()
    }

    function llevarActualizar(id) {
        navigate("/actualizarlibro/"+id)
    }

    async function eliminarLibro(id) {
        let respuesta = await fetch("http://localhost:3000/api/libros/eliminar/"+id, {
            method: 'DELETE'
        })
        let msj = await respuesta.json()
        alert(msj.mensaje)
        traerDatos()
    }

    return(
        <div>
            <h1>Gestion Libros</h1>
            <div>
                <input type="text" placeholder="escriba titulo" onChange={(e)=>setTitulo(e.target.value)}></input>
                <input type="number" placeholder="escriba año publicacion" onChange={(e)=>setAnioPublicacion(e.target.value)}></input>
                <input type="number" placeholder="escriba cantidad" onChange={(e)=>setCantidad(e.target.value)}></input>
                
                <select onChange={(e)=>setAutorId(e.target.value)}>
                    <option value="">Seleccione Autor</option>
                    {autores.map((aut)=>(
                        <option key={aut.id} value={aut.id}>{aut.nombre}</option>
                    ))}
                </select>

                <select onChange={(e)=>setCategoriaId(e.target.value)}>
                    <option value="">Seleccione Categoria</option>
                    {categorias.map((cat)=>(
                        <option key={cat.id} value={cat.id}>{cat.nombre}</option>
                    ))}
                </select>

                <button onClick={guardar}>guardar</button>
            </div>
            <table>
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Titulo</th>
                        <th>Año</th>
                        <th>Cantidad</th>
                        <th>Autor Id</th>
                        <th>Categoria Id</th>
                        <th>eliminar</th>
                        <th>actualizar</th>
                    </tr>
                </thead>
                <tbody>
                    {libros.map((index)=>(
                        <tr>
                            <td>{index.id}</td>
                            <td>{index.titulo}</td>
                            <td>{index.anio_publicacion}</td>
                            <td>{index.cantidad}</td>
                            <td>{index.autor_id}</td>
                            <td>{index.categoria_id}</td>
                            <td><button onClick={()=>eliminarLibro(index.id)}>eliminar</button></td>
                            <td><button onClick={()=>llevarActualizar(index.id)}>actualizar</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TablaLibros;