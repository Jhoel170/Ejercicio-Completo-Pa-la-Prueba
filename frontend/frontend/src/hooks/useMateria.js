import { useEffect, useState } from "react";
import { api } from "../utils/api";

export const useMateria = () => {
    const [materias, setMaterias] = useState([]);
    const token = localStorage.getItem('token');
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    useEffect(() => {
        api.get('/materia', { headers })
            .then((res) => setMaterias(res.data))
            .catch((err) => console.log(err));
    }, []);

    const agregarMateria = (nuevaMateria) => {
        return api.post('/materia', nuevaMateria, { headers })
            .then((res) => {
                setMaterias(prev => [...prev, res.data]);
                return res.data;
            });
    };

    const editarMateria = (id, materiaActualizada) => {
        return api.put(`/materia/${id}`, materiaActualizada, { headers })
            .then((res) => {
                setMaterias(prev => prev.map(materia => materia.id == id ? res.data : materia));
                return res.data;
            });
    };

    const eliminarMateria = (id) => {
        return api.delete(`/materia/${id}`, { headers })
            .then(() => setMaterias(prev => prev.filter(materia => materia.id != id)));
    };

    return { materias, agregarMateria, editarMateria, eliminarMateria };
};
