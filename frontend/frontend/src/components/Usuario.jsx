const Usuario = (props) => {
    const { nombre, email, rol } = props;

    return(
        <div className="usuario-card">
            <h1 className="usuario-nombre">{nombre}</h1>
            <h2 className="usuario-email">{email}</h2>
            <p className="usuario-rol">Rol: {rol}</p>
        </div>
    );
}

export default Usuario;
