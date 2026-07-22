import { Link } from "react-router-dom"

function HomePage() {
 return(
    <div className="home-page">
        <h1 className="home-title"><em><strong>Bienvenidos</strong></em></h1>
        
        <Link className="button button-primary" to={"/usuarios/login"}>Iniciar Sesión</Link>
    </div>
 )
}

export default HomePage;
