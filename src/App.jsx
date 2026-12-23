import Layount from "./pages/layount";
import { Route,Routes} from "react-router-dom";
import Reservation from "./pages/reservation";
import Confirmation from "./pages/Confirmation";
import Home from "./pages/home";

export default function App(){
  return(
    <div>
      <Routes>
        <Route path="/" element={<Layount />}>
        <Route index element={<Home />}/>
        <Route path="reservation" element={<Reservation />}/>
        <Route path="confirmation" element={<Confirmation />}/>
        </Route>
      </Routes>
    </div>
  )
}
