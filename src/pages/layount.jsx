import { NavLink,Outlet} from "react-router-dom";
 
export default  function Layount(){
    return(
        <div>
            <header className="border-bottom py-3 px-4 mb-4">
                <nav className="d-flex justify-content-end gap-3">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/reservation" >Reservation</NavLink>
                    <NavLink to="/confirmation" >Confirmation</NavLink>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
            <footer className="border-top py-4 mt-5 text-center text-muted bg-light">
                @ 2026 CinéNova
            </footer>
        </div>
    )
}