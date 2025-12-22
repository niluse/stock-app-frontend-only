import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import Home from "../pages/Home";
import Products from "../pages/Products";
import Purchases from "../pages/Purchases";
import Sales from "../pages/Sales";
import Firms from "../pages/Firms";
import Brands from "../pages/Brands";
import Categories from "../pages/Categories";
import PrivateRouter from "./PrivateRouter";

const AppRouter = () => {
  return (
    <Router basename="/stock-app-frontend-only">
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/stock" element={<PrivateRouter />}>
          <Route path="" element={<Dashboard />}>
            <Route index element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route path="purchases" element={<Purchases />} />
            <Route path="sales" element={<Sales />} />
            <Route path="firms" element={<Firms />} />
            <Route path="brands" element={<Brands />} />
            <Route path="categories" element={<Categories />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRouter;
