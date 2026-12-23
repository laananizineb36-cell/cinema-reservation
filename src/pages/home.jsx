
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {useState,useEffect} from 'react';

export default function Home() {
  const navigate = useNavigate();
  const [film, setfilm] = useState([]);

  useEffect(() => {
    const Data = async () => {
      try {
        const res = await axios.get("https://ghibliapi.vercel.app/films");
        setfilm(res.data); 
      } catch (err) {
        console.log(err);
      }
    };

    Data();
  }, []);

  return (
    <div className="container text-center mt-5">
      <h1>Bienvenue chez CinéNova 🎬</h1>

      <p>
        Réservez vos places de cinéma facilement
        et profitez de vos films préférés.
      </p>

      <h2>Nos films</h2>
  <div className="row g-4 justify-content-center mt-3">
        { film.map((e) => (
      <div key={e.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
        <div className="card h-100 p-3">
          <img src={e.image} alt={e.title} className="img-fluid rounded mb-2"  style={{ height: "240px", objectFit: "cover" }}/>
          <h5>{e.title}</h5>
<button
  type="button" className="btn btn-primary w-100 mt-auto" onClick={() => navigate("/reservation", { state: { film: e.title }})}>Réserver maintenant</button></div></div>
    ))}
</div> 
</div>);}
