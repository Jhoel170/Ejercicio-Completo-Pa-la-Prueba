import EstudianteForm from "./components/EstudianteForm";
import EstudiantesPage from "./pages/EstudiantePage";
import HomePage from "./pages/HomePage";
import DetalleEstudiante from "./pages/DetalleEstudiante";
import UsuarioDetalle from "./pages/UsuarioDetalle";
import UsuarioPage from "./pages/UsuarioPage";
import UsuarioForm from "./components/UsuarioForm";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEstudiante } from "./hooks/useEstudiante"; 
import { useUsuario } from "./hooks/useUsuario";
import LoginPage from "./pages/LoginPage";
import LoginForm from "./components/LoginForm";
import MateriaPage from "./pages/MateriaPage";
import MateriaForm from "./components/MateriaForm";
import MatriculaPage from "./pages/MatriculaPage";
import { useMateria } from "./hooks/useMateria";




const App = () => {
  const { estudiantes, agregarEstudiante, eliminarEstudiante, editarEstudiante} = useEstudiante();
  const { usuarios, agregarUsuario, eliminarUsuario, editarUsuario, loginUsuario} = useUsuario();
  const { materias, agregarMateria, editarMateria, eliminarMateria } = useMateria();

  

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/estudiantes" element= {<EstudiantesPage estudiantes = {estudiantes} onEliminar = {eliminarEstudiante}/>}></Route> {/* 3 */ }
        <Route path="/estudiantes/nuevo" element= {<EstudianteForm onAgregar = {agregarEstudiante} />}></Route>
        <Route path= "/estudiantes/detalle/:id" element= {<DetalleEstudiante onEliminar = {eliminarEstudiante} onEditar = {editarEstudiante} />}></Route>
        <Route path = "/estudiantes/editar/:id" element = {<EstudianteForm modo="editar" onEditar ={editarEstudiante}/>}></Route>
        
        <Route path="/" element= {<HomePage/>}></Route>
        <Route path="/usuarios" element= {<UsuarioPage usuarios = {usuarios} onEliminar ={eliminarUsuario}></UsuarioPage>}></Route>
        <Route path="/usuarios/nuevo" element={<UsuarioForm onAgregar = {agregarUsuario}></UsuarioForm>}></Route>
        <Route path= "/usuarios/detalle/:id" element={<UsuarioDetalle onEliminar={eliminarUsuario} onEditar={editarUsuario}></UsuarioDetalle>}></Route>
        <Route path="/usuarios/editar/:id" element={<UsuarioForm modo="editar" onEditar={editarUsuario}></UsuarioForm>}></Route>
        <Route path="/usuarios/login" element = {<LoginPage onLogin={loginUsuario}></LoginPage>} ></Route>
        <Route path="/materias" element={<MateriaPage materias={materias} onEliminar={eliminarMateria} />}></Route>
        <Route path="/materias/nueva" element={<MateriaForm onAgregar={agregarMateria} />}></Route>
        <Route path="/materias/editar/:id" element={<MateriaForm modo="editar" onEditar={editarMateria} />}></Route>
        <Route path="/matriculas" element={<MatriculaPage estudiantes={estudiantes} materias={materias} />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
