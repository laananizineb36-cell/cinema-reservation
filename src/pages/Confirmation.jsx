
import { useLocation, useNavigate } from "react-router-dom";

export default function Confirmation() {

  const location = useLocation();
  const navigate = useNavigate();

  const { film, date, heure, sieges } = location.state || {};

  if (!film) {
    return (
      <div className="container mt-5 text-center">
        <h2>Aucune réservation trouvée</h2>
        <button className="btn btn-primary" onClick={() => navigate("/reservation")}>Réserver maintenan</button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h1 className="text-success text-center">Réservation confirmée </h1> <hr />

        <p><strong>Film :</strong> {film}</p>
        <p><strong>Date :</strong> {date}</p>
        <p><strong>Heure :</strong> {heure}</p>
        <p><strong>Sièges :</strong> {sieges.join(", ")}</p>

        <button
          className="btn btn-primary"
          onClick={() => navigate("/")}
        >
          Retour à l'accueil
        </button>
      </div>
    </div>
  );
}

