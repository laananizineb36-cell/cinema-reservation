

import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Reservation() {

  const navigate = useNavigate();
  const location = useLocation();
  
  const [film, setfilm] = useState(location.state?.film || "");
  const [date, setdate] = useState("");
  const [heure, setheure] = useState("");
  const [sieges, setsieges] = useState([]);

  const places = ["A1", "A2", "A3", "A4", "B1", "B2", "B3", "B4"];

  const choisirSiege = (place) => {
    if (sieges.includes(place)) {
      setsieges(sieges.filter((s) => s !== place));
    } else {
      setsieges([...sieges, place]);
    }
  };

  const confirmer = () => {
    if (!film || !date || !heure || sieges.length === 0) {
      alert("Veuillez remplir tous les champs");
      return;
    }

    navigate("/confirmation", {
      state: { film, date, heure, sieges }
    });
  };

  return (
    <div className="container mt-4">
      <h1>Réservation</h1>

     <label>Film sélectionné</label>
     <input type="text"className="form-control mb-3"value={film}/>

      <label>Choisir une date</label>
      <input type="date"className="form-control mb-3"value={date} onChange={(e) => setdate(e.target.value)}/>

      <label>Choisir une séance</label>
      <select
        className="form-control mb-3" value={heure} onChange={(e) => setheure(e.target.value)}>
        <option value="">Choisir une heure</option>
        <option value="14:00">14:00</option>
        <option value="17:00">17:00</option>
        <option value="20:00">20:00</option>
      </select>

      <h4>Choisir vos sièges</h4>

      <div className="d-flex flex-wrap gap-2 mb-3">
        {places.map((place) => (
          <button key={place} className={`btn ${sieges.includes(place)? "btn-success": "btn-outline-primary"}`}onClick={() => choisirSiege(place)}>{place}</button> ))}
      </div>

      <p>Sièges sélectionnés : {sieges.join(", ")}</p>

      <button className="btn btn-dark" onClick={confirmer}>Confirmer la réservation </button>
    </div>
  );
}
