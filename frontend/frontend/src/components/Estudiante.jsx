const Estudiante = (props) => {
    const {nombre, edad, url} = props;
    return(
        <div className="estudiante-card">
            <h1 className="estudiante-nombre">
                {nombre}
            </h1>
            <h2 className="estudiante-edad">
                {edad}
            </h2>
            <a className="estudiante-link" href={url}>Home page</a>
        </div>
    );
}

export default Estudiante;
