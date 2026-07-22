import { useNavigate } from "react-router-dom";

const MateriaPage = (props) => {
    const { materias, onEliminar } = props;
    const navegar = useNavigate();

    return (
        <div className="materias-page">
            <h1>Materias</h1>
            <button className="button-primary" onClick={() => navegar('/materias/nueva')}>+ Agregar materia</button>
            <div className="materias-lista">
                {materias.map((materia) =>
                    <div className="card materia-card" key={materia.id}>
                        <h2>{materia.nombre}</h2>
                        <div className="actions">
                            <button className="button-secondary" onClick={() => navegar(`/materias/editar/${materia.id}`)}>Editar</button>
                            <button className="button-danger" onClick={() => onEliminar(materia.id)}>Eliminar</button>
                        </div>
                    </div>
                )}
            </div>
            <button className="button-secondary" onClick={() => navegar('/estudiantes')}>Volver a estudiantes</button>
        </div>
    );
};

export default MateriaPage;
