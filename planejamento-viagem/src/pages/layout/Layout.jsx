import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/contato">Contato</Link>
          </li>
          <li>
            <Link to="/lancamentos">Lançamentos</Link>
          </li>
          <li>
            <Link to="/liquidacao">Liquidação</Link>
          </li>
          <li>
            <Link to="/novidades">Novidades</Link>
          </li>       
        </ul>
      </nav>

      <Outlet />
    </>
  )
};

export default Layout;