import { useEffect, useState } from "react";
import { Typography, Button, Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import useStockCalls from "../service/useStockCalls";
import { useSelector } from "react-redux";
import ProductModal from "../components/ProductModal";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const Products = () => {
  const { getStocks, deleteStock } = useStockCalls();
  const { products, loading } = useSelector((state) => state.stock);
  const [open, setOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    getStocks("categories");
    getStocks("products");
    getStocks("brands");
  }, []); // eslint-disable-line

  const handleOpen = (product = null) => {
    setSelectedProduct(product);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedProduct(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteStock("products", id);
    }
  };

  const columns = [
    { field: "_id", headerName: "ID", width: 100, hide: true },
    { field: "name", headerName: "Product Name", flex: 1, minWidth: 150 },
    { field: "category", headerName: "Category", flex: 1, minWidth: 120 },
    { field: "brand", headerName: "Brand", flex: 1, minWidth: 120 },
    { field: "quantity", headerName: "Stock", width: 100 },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      renderCell: (params) => (
        <Box>
          <Button
            size="small"
            onClick={() => handleOpen(params.row)}
            startIcon={<EditIcon />}>
            Edit
          </Button>
          <Button
            size="small"
            color="error"
            onClick={() => handleDelete(params.row._id)}
            startIcon={<DeleteIcon />}>
            Delete
          </Button>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <Typography variant="h5" color="error" mb={3}>
        Products
      </Typography>
      <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 3 }}>
        New Product
      </Button>

      <ProductModal
        open={open}
        handleClose={handleClose}
        product={selectedProduct}
      />

      <Box sx={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={products}
          columns={columns}
          pageSize={10}
          rowsPerPageOptions={[10, 25, 50]}
          loading={loading}
          getRowId={(row) => row._id}
          disableSelectionOnClick
        />
      </Box>
    </Box>
  );
};

export default Products;
