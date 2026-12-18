import "./App.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./ProtectedRoute";
import Login from "./Login";
import Product from "./Product";
import { useDispatch } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CartList from "./CartList";
import Layout from "./Layout";

function App() {
  const dispatch = useDispatch();
  return (
    <>
      <ToastContainer position="top-center" autoClose={2000} />
      <BrowserRouter basename="/ReactRedux">
        <Routes>
          {/* Login Page */}
          <Route path="/" element={<Login />}></Route>
          {/* Layout Page */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/Product" element={<Product />}></Route>
              <Route path="/CartList" element={<CartList />}></Route>
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
