import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Inicio from './pages/Inicio'
import Nosotros from './pages/Nosotros'
import Contacto from './pages/Contacto'
import Catalogo from './pages/Catalogo'
import DetalleProducto from './pages/DetalleProducto'

import './CSS/estilosPrincipales.css'
import './CSS/modoOscuro.css'

function App() {
    return (
        <>
            <Routes>
                <Route path='/' element={<Layout><Inicio /></Layout>} />
                <Route path='/nosotros' element={<Layout><Nosotros /></Layout>} />
                <Route path='/contacto' element={<Layout><Contacto /></Layout>} />
                <Route path='/catalogo' element={<Layout><Catalogo /></Layout>} />
                <Route path="catalogo/:id" element={<DetalleProducto />} />
            </Routes>
        </>
    )
}

export default App