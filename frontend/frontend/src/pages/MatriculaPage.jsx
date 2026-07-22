import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";

const MatriculaPage = (props) => {
    const { estudiantes, materias } = props;
    const navegar = useNavigate();
    const [nuevaMatricula, setNuevaMatricula] = useState({ EstudianteId: '', MateriaId: '' });
    const [matriculas, setMatriculas] = useState([]);
    const [mensaje, setMensaje] = useState('');

    const cargarMatriculas = (EstudianteId) => {
        if (!EstudianteId) {
            setMatriculas([]);
            return;
        }
        api.get(`/estudiante/${EstudianteId}/matriculas`)
            .then((res) => setMatriculas(res.data))
            .catch((err) => {
                console.log(err);
                setMensaje('No se pudieron cargar las matrículas');
            });
    };

    useEffect(() => {
        cargarMatriculas(nuevaMatricula.EstudianteId);
    }, [nuevaMatricula.EstudianteId]);

    const handlerSubmit = (e) => {
        e.preventDefault();
        setMensaje('');
        api.post('/matricula/nueva', nuevaMatricula)
            .then(() => {
                setMensaje('Matrícula registrada correctamente');
                cargarMatriculas(nuevaMatricula.EstudianteId);
                setNuevaMatricula(prev => ({ ...prev, MateriaId: '' }));
            })
            .catch((err) => setMensaje(err.response?.data?.mensaje || 'Ocurrió un error al matricular'));
    };

    const eliminarMatricula = (MateriaId) => {
        api.delete(`/matricula/${nuevaMatricula.EstudianteId}/${MateriaId}`)
            .then(() => cargarMatriculas(nuevaMatricula.EstudianteId))
            .catch((err) => setMensaje(err.response?.data?.mensaje || 'No se pudo eliminar la matrícula'));
    };

    return (
        <div className="matriculas-page">
            <h1>Matrículas</h1>
            <form className="form-card" onSubmit={handlerSubmit}>
                <div className="field">
                    <label htmlFor="matricula_estudiante">Estudiante:</label>
                    <select
                        id="matricula_estudiante"
                        value={nuevaMatricula.EstudianteId}
                        onChange={(e) => setNuevaMatricula(prev => ({ ...prev, EstudianteId: e.target.value }))}
                        required
                    >
                        <option value="">Selecciona un estudiante</option>
                        {estudiantes.map((estudiante) => <option key={estudiante.id} value={estudiante.id}>{estudiante.nombre}</option>)}
                    </select>
                </div>
                <div className="field">
                    <label htmlFor="matricula_materia">Materia:</label>
                    <select
                        id="matricula_materia"
                        value={nuevaMatricula.MateriaId}
                        onChange={(e) => setNuevaMatricula(prev => ({ ...prev, MateriaId: e.target.value }))}
                        required
                    >
                        <option value="">Selecciona una materia</option>
                        {materias.map((materia) => <option key={materia.id} value={materia.id}>{materia.nombre}</option>)}
                    </select>
                </div>
                <div className="form-actions"><input className="button-primary" type="submit" value="Matricular" /></div>
                <p className="error">{mensaje}</p>
            </form>
            <section className="matriculas-lista">
                <h2>Materias del estudiante</h2>
                {matriculas.map((matricula) =>
                    <div className="card matricula-card" key={`${matricula.EstudianteId}-${matricula.MateriaId}`}>
                        <p>{matricula.materia?.nombre}</p>
                        <button className="button-danger" onClick={() => eliminarMatricula(matricula.MateriaId)}>Eliminar</button>
                    </div>
                )}
            </section>
            <button className="button-secondary" onClick={() => navegar('/estudiantes')}>Volver a estudiantes</button>
        </div>
    );
};

export default MatriculaPage;
