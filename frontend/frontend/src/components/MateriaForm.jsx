import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../utils/api";

const MateriaForm = (props) => {
    const { onAgregar, onEditar, modo } = props;
    const esEdicion = modo === 'editar';
    const { id } = useParams();
    const navegar = useNavigate();
    const [nuevaMateria, setNuevaMateria] = useState({ nombre: '' });
    const [error, setError] = useState('');

    useEffect(() => {
        if (esEdicion) {
            api.get(`/materia/${id}`)
                .then((res) => setNuevaMateria(res.data))
                .catch((err) => console.log(err));
        }
    }, [id, esEdicion]);

    const handlerSubmit = (e) => {
        e.preventDefault();
        if (!nuevaMateria.nombre.trim()) {
            setError('El nombre de la materia es obligatorio');
            return;
        }
        setError('');
        const promesa = esEdicion
            ? onEditar(nuevaMateria.id, nuevaMateria)
            : onAgregar(nuevaMateria);

        promesa.then(() => navegar('/materias'))
            .catch((err) => setError(err.response?.data?.mensaje || 'Ocurrió un error'));
    };

    return (
        <form className="form-card" onSubmit={handlerSubmit}>
            <h2>{esEdicion ? 'Editar materia' : 'Nueva materia'}</h2>
            <div className="field">
                <label htmlFor="materia_nombre">Nombre:</label>
                <input
                    id="materia_nombre"
                    type="text"
                    value={nuevaMateria.nombre}
                    onChange={(e) => setNuevaMateria(prev => ({ ...prev, nombre: e.target.value }))}
                    required
                />
            </div>
            <div className="error">{error}</div>
            <div className="form-actions">
                <input className="button-primary" type="submit" value={esEdicion ? 'Guardar cambios' : 'Agregar'} />
                <button className="button-secondary" type="button" onClick={() => navegar('/materias')}>Volver</button>
            </div>
        </form>
    );
};

export default MateriaForm;
