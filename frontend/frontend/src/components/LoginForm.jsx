import { useState } from "react";
import { useNavigate } from "react-router-dom";
const LoginForm = (props) =>{

const {onLogin} = props;
const navegar = useNavigate();
const [login, setLogin] = useState({
    email: "",
    password: "",
})
const [mostrarPassword, setMostrarPassword] = useState(false);

const handlerSubmit = async (e) => {
    e.preventDefault();
    onLogin(login.email, login.password)
}

const handlerChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };


    return(
        <div className="login-page">
            <h1 className="login-title">LOGIN</h1>
            <form className="login-form" onSubmit={handlerSubmit}>
                <div className="field">
                <label htmlFor="loginEmail">Email:</label>
                <input type="email" name="email" id="loginEmail" value={login.email} onChange={handlerChange}/>
            </div>
            <div className="field">
                <label htmlFor="loginPassword">Contraseña:</label>
                <div className="password-field">
                    <input type={mostrarPassword ? "text" : "password"} name="password" id="loginPassword" value={login.password} onChange={handlerChange}/>
                    <button
                        className="password-toggle"
                        type="button"
                        onClick={() => setMostrarPassword(!mostrarPassword)}
                        aria-label={mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                    >
                        {mostrarPassword ? "🙈" : "👁"}
                    </button>
                </div>
            </div>
            <div className="login-actions">
                <input
                className="button-primary"
                type="submit" 
                value="Ingresar" />
                <button className="button-secondary" type="button" onClick={() => navegar('/')}>Volver</button>
            </div>
            </form>
        </div>
    )
}

export default LoginForm;
