import Estudiante from "../components/Estudiante";
import { useNavigate } from "react-router-dom";
import EstudianteForm from "../components/EstudianteForm";
import { useState } from "react";

const EstudiantePage = (props) => {
    const { estudiantes } = props;
    const navegar = useNavigate();
    const [token, setToken] = useState(localStorage.getItem('token'));
    return (
        <div className="estudiantes-page">
            <button className="button-primary" onClick={() => navegar("/estudiantes/nuevo")}>+</button>
            <button className="button-secondary" onClick={() => {
                localStorage.clear()
                navegar("/Usuarios/login")

            }}>Cerrar sesión</button>
            <div className="estudiantes-lista">
            {
                estudiantes.map((estudiante) =>
                    <div className="estudiante-item" key={estudiante.id}>
                        <Estudiante
                            nombre={estudiante.nombre}
                            edad={estudiante.edad}
                            url={estudiante.url} />
                        <button className="button-secondary" onClick={() => navegar(`/estudiantes/detalle/${estudiante.id}`)}>Detalle</button>
                    </div>

                )
            }
            </div>
            <button className="button-secondary" onClick={() => {
                if (!token) {
                    navegar('/estudiantes')
                    console.log('No permitido')
                } else {
                    navegar('/Usuarios')
                }
            }}>Ver Usuarios</button>
            <button className="button-secondary" onClick={() => navegar('/materias')}>Ver Materias</button>
            <button className="button-primary" onClick={() => navegar('/matriculas')}>Gestionar Matrículas</button>
        </div>
    );
}
export default EstudiantePage;
