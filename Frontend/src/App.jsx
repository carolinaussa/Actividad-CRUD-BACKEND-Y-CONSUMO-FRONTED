import { BrowserRouter, Routes, Route } from "react-router-dom"
import TablaUsuarios from "./TablaUsuarios"
import ActualizarUsuario from "./ActualizarUsuario"
import TablaAutores from "./TablaAutores"
import ActualizarAutor from "./ActualizarAutor"
import TablaCategorias from "./TablaCategorias"
import ActualizarCategoria from "./ActualizarCategoria"
import TablaLibros from "./TablaLibros"
import ActualizarLibro from "./ActualizarLibro"
import TablaPrestamos from "./TablaPrestamos"
import ActualizarPrestamos from "./ActualizarPrestamos"

function App() {
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/usuarios" element={<TablaUsuarios/>}></Route>
        <Route path="/actualizarusuario/:id" element={<ActualizarUsuario/>}></Route>

        <Route path="/autores" element={<TablaAutores/>}></Route>
        <Route path="/actualizarautor/:id" element={<ActualizarAutor/>}></Route>

        <Route path="/categorias" element={<TablaCategorias/>}></Route>
        <Route path="/actualizarcategoria/:id" element={<ActualizarCategoria/>}></Route>

        <Route path="/libros" element={<TablaLibros/>}></Route>
        <Route path="/actualizarlibro/:id" element={<ActualizarLibro/>}></Route>

        <Route path="/prestamos" element={<TablaPrestamos/>}></Route>
        <Route path="/actualizarprestamo/:id" element={<ActualizarPrestamos/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;