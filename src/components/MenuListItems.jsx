import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import StoreIcon from "@mui/icons-material/Store";
import InventoryIcon from "@mui/icons-material/Inventory";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import BrandingWatermarkIcon from "@mui/icons-material/BrandingWatermark";
import CategoryIcon from "@mui/icons-material/Category";
import { useNavigate, useLocation } from "react-router-dom";

const menuItems = [
  { text: "Dashboard", icon: <DashboardIcon />, path: "/stock" },
  { text: "Products", icon: <InventoryIcon />, path: "/stock/products" },
  { text: "Purchases", icon: <ShoppingCartIcon />, path: "/stock/purchases" },
  { text: "Sales", icon: <StoreIcon />, path: "/stock/sales" },
  { text: "Firms", icon: <LocalShippingIcon />, path: "/stock/firms" },
  { text: "Brands", icon: <BrandingWatermarkIcon />, path: "/stock/brands" },
  { text: "Categories", icon: <CategoryIcon />, path: "/stock/categories" },
];

const MenuListItems = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <List>
      {menuItems.map((item) => (
        <ListItem key={item.text} disablePadding>
          <ListItemButton
            onClick={() => navigate(item.path)}
            selected={location.pathname === item.path}>
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.text} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};

export default MenuListItems;
