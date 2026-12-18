import { Link } from "react-router-dom";
import AddToCart from "./AddToCart";
import Logout from "./Logout";
import "./Header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="logo">ShopEasy</div>

      <nav>
        <ul className="nav-links">
          <li>
            <Link to="Product">Home</Link>
          </li>
        </ul>
      </nav>
      <div className="header-actions">
        <AddToCart />
        <Logout />
      </div>
    </header>
  );
};

export default Header;
