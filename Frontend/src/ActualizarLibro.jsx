import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

function ActualizarLibro(){
    const [titulo, setTitulo] = useState("")
    const [anio_publicacion, setAnioPublicacion] = useState("")
    const [cantidad, setCantidad] = useState("")
    const [autor_id, setAutorId] = useState("")
    const [categoria_id, setCategoriaId] = useState("")
    const [autores, setAutores] = useState([])
    const [categorias, setCategorias] = useState([])
    let {id} = useParams()
    let navigate = useNavigate()

    useEffect(()=>{
        traerAutores()
        traerCategorias()
    },[])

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

    async function actualizar(){
        let respuesta = await fetch("http://localhost:3000/api/libros/actualizar/"+id,{
            method:"PUT",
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
        let res = await respuesta.json()
        alert(res.mensaje)
        navigate("/libros")
    }

    return(
        <div>
            <h1>Actualizar Libro</h1>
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

                <button onClick={actualizar}>guardar</button>
            </div>
        </div>
    )
}

export default ActualizarLibro;