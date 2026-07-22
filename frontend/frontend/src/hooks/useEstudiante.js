import { useState, useEffect } from "react";
import { api } from "../utils/api";


export const useEstudiante = () => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [estudiantes, setEstudiantes] = useState([]);
    /*useEffect(() => {
        const handleStorageChange = async () => {
            const nuevoToken = await localStorage.getItem('token')
            setToken(nuevoToken)
        }
        window.addEventListener('storage', handleStorageChange)
        return () => window.removeEventListener('storage', handleStorageChange)
    }, [token])*/

    useEffect(() => {
        if (token) {
            api.get("/estudiantes", { headers: { Authorization: `Bearer ${token}` } })
                .then((res) => {
                    setEstudiantes(Array.isArray(res.data) ? res.data : (res.data.data || []))
                })
                .catch((err) => {
                    console.log(err);
                })
        }
    }, [token])

    const agregarEstudiante = (nuevoEstudiante) => {

        return api.post("/estudiantes", nuevoEstudiante, { headers: { Authorization: `Bearer ${token}` } })
            .then((res) => {
                const estudiante = res.data.data || res.data;
                setEstudiantes(prev => [...prev, estudiante]);
                return estudiante;
            })
            .catch((err) => {
                console.log("Error al agregar un estudiante");
                throw err;
            })
    }
    const eliminarEstudiante = (id) => {
        api.delete(`/estudiantes/${id}`, { headers: { Authorization: `Bearer ${token}` } })
            .then(() => setEstudiantes(prev => prev.filter(e => e.id != id)))
            .catch((err) => {
                console.log(err);
            })
    }
    const editarEstudiante = (id, estudianteActualizado) => {
        return api.put(`/estudiantes/${id}`, estudianteActualizado, { headers: { Authorization: `Bearer ${token}` } })
            .then((res) => {
                const estudiante = res.data.data || res.data;
                setEstudiantes(prev =>
                    prev.map(est =>
                        est.id == id ? estudiante : est
                    )
                );
                return estudiante;
            })
            .catch((err) => {
                console.log(err);
                throw err;
            });
    }

    return { estudiantes, agregarEstudiante, eliminarEstudiante, editarEstudiante }

}
