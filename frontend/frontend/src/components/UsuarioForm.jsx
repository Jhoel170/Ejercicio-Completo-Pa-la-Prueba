import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../utils/api"

const UsuarioForm = (props) => {
    const token = localStorage.getItem('token')
    const navegar = useNavigate();
    const { id } = useParams();
    const { onAgregar, onEditar, modo } = props;
    const esEdicion = modo === "editar"
    const [nuevoUsuario, setNuevoUsuario] = useState({
        nombre: "",
        email: "",
        rol: "visualizador"
    });
    const [errorNombre, setErrorNombre] = useState("");
    const [errorEmail, setErrorEmail] = useState("");
    const [errorForm, setErrorForm] = useState("");
    const [errorPassword, setErrorPassword] = useState("")
    const [mostrarPassword, setMostrarPassword] = useState(false);
    useEffect(() => {
        if (esEdicion) {
            api.get(`/usuarios/${id}`, { headers: { Authorization: `Bearer ${token}` } })
                .then((res) => {
                    setNuevoUsuario(res.data.data || res.data);
                })
                .catch((err) => {
                    console.log(err);
                });
        }
    }, [id, esEdicion]);
    const handlerSubmit = (e) => {
        e.preventDefault();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const nombreValido = nuevoUsuario.nombre.length >= 6;
        const emailValido = emailRegex.test(nuevoUsuario.email);
        const passwordValido = esEdicion || (nuevoUsuario.password && nuevoUsuario.password.length >= 6);

        setErrorNombre(nombreValido ? "" : "Nombre debe tener al menos 6 caracteres");
        setErrorEmail(emailValido ? "" : "Email inválido");
        setErrorPassword(passwordValido ? "" : "Password debe tener al menos 6 caracteres");

        if (nombreValido && emailValido && passwordValido) {
            setErrorForm("");
            const promesa = esEdicion
                ? onEditar(nuevoUsuario.id, nuevoUsuario)
                : onAgregar(nuevoUsuario)
            promesa
                .then(() => {
                    navegar('/usuarios')
                })
                .catch((err) => {
                    setErrorForm(err.response?.data?.mensaje || "Ocurrió un error");
                })
        }
    }
    return (
        <form className="form-card usuario-form" onSubmit={handlerSubmit}>
            {
                esEdicion &&
                <div className="field">
                    <label htmlFor="ad_id">ID: </label>
                    <input
                        type="text"
                        value={nuevoUsuario.id || ""}
                        disabled
                    />
                </div>
            }
            <div className="field">
                <label htmlFor="ad_nombre">
                    Nombre:
                </label>
                <input
                    type="text"
                    id="ad_nombre"
                    name="nombre"
                    value={nuevoUsuario.nombre}
                    onChange={(e) =>
                        setNuevoUsuario(prev => ({
                            ...prev,
                            nombre: e.target.value
                        }))
                    }
                    required
                />
                <div className="error">{errorNombre}</div>
                <div className="field">
                    <label htmlFor="ad_email">
                        Email:
                    </label>
                    <input
                        type="email"
                        id="ad_email"
                        name="email"
                        value={nuevoUsuario.email || ""}
                        onChange={(e) =>
                            setNuevoUsuario(prev => ({
                                ...prev,
                                email: e.target.value
                            }))
                        }
                        required
                    />
                    <div className="error">{errorEmail}</div>
                </div>
                {
                    !esEdicion &&
                    <div className="field">
                        <label htmlFor="ad_password">Password: </label>
                        <div className="password-field">
                            <input
                                type={mostrarPassword ? "text" : "password"}
                                id="ad_password"
                                name="password"
                                value={nuevoUsuario.password || ""}
                                onChange={(e) =>
                                    setNuevoUsuario(prev => ({
                                        ...prev,
                                        password: e.target.value
                                    }))
                                }
                                disabled={esEdicion}
                            />
                            <button
                                className="password-toggle"
                                type="button"
                                onClick={() => setMostrarPassword(!mostrarPassword)}
                                aria-label={mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                            >
                                {mostrarPassword ? "🙈" : "👁"}
                            </button>
                        </div>
                        <div className="error">{errorPassword}</div>
                    </div>
                }
                <div className="field">
                    <label htmlFor="ad_rol">Rol:</label>
                    <select
                        id="ad_rol"
                        name="rol"
                        value={nuevoUsuario.rol || "visualizador"}
                        onChange={(e) =>
                            setNuevoUsuario(prev => ({
                                ...prev,
                                rol: e.target.value
                            }))
                        }
                    >
                        <option value="admin">Administrador</option>
                        <option value="visualizador">Visualizador</option>
                    </select>
                </div>
                <div className="form-actions">
                    <input
                        className="button-primary"
                        type="submit"
                        value={esEdicion ? "Guardar cambios" : "Agregar"}
                    />
                    <button className="button-secondary" type="button" onClick={() => navegar('/usuarios')}>Volver</button>
                </div>
            </div>
        </form>
    );
}

export default UsuarioForm
