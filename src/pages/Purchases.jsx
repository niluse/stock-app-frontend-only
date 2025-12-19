import { useEffect, useState } from "react";
import { Typography, Button, Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import useStockCalls from "../service/useStockCalls";
import { useSelector } from "react-redux";
import PurchaseModal from "../components/PurchaseModal";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const Purchases = () => {
  const { getStocks, deleteStock } = useStockCalls();
  const { purchases, loading } = useSelector((state) => state.stock);
  const [open, setOpen] = useState(false);
  const [selectedPurchase, setSelectedPurchase] = useState(null);

  useEffect(() => {
    getStocks("products");
    getStocks("purchases");
    getStocks("brands");
    getStocks("firms");
  }, []); // eslint-disable-line

  const handleOpen = (purchase = null) => {
    setSelectedPurchase(purchase);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedPurchase(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this purchase?")) {
      deleteStock("purchases", id);
    }
  };

  const columns = [
    {
      field: "createdAt",
      headerName: "Date",
      width: 120,
      valueFormatter: (params) => new Date(params.value).toLocaleDateString(),
    },
    { field: "firm", headerName: "Firm", flex: 1, minWidth: 150 },
    { field: "product", headerName: "Product", flex: 1, minWidth: 150 },
    { field: "brand", headerName: "Brand", flex: 1, minWidth: 120 },
    { field: "quantity", headerName: "Quantity", width: 100 },
    {
      field: "price",
      headerName: "Price",
      width: 100,
      valueFormatter: (params) => `$${params.value}`,
    },
    {
      field: "amount",
      headerName: "Amount",
      width: 120,
      valueFormatter: (params) => `$${params.value}`,
    },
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
        Purchases
      </Typography>
      <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 3 }}>
        New Purchase
      </Button>

      <PurchaseModal
        open={open}
        handleClose={handleClose}
        purchase={selectedPurchase}
      />

      <Box sx={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={purchases}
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

export default Purchases;
