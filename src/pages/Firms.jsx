import { useEffect, useState } from "react";
import {
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
} from "@mui/material";
import useStockCalls from "../service/useStockCalls";
import { useSelector } from "react-redux";
import FirmModal from "../components/FirmModal";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const Firms = () => {
  const { getStocks, deleteStock } = useStockCalls();
  const { firms, loading } = useSelector((state) => state.stock);
  const [open, setOpen] = useState(false);
  const [selectedFirm, setSelectedFirm] = useState(null);

  useEffect(() => {
    getStocks("firms");
  }, []); // eslint-disable-line

  const handleOpen = (firm = null) => {
    setSelectedFirm(firm);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedFirm(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this firm?")) {
      deleteStock("firms", id);
    }
  };

  return (
    <Box>
      <Typography variant="h5" color="error" mb={3}>
        Firms
      </Typography>
      <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 3 }}>
        New Firm
      </Button>

      <FirmModal open={open} handleClose={handleClose} firm={selectedFirm} />

      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Grid container spacing={3}>
          {firms.map((firm) => (
            <Grid item xs={12} sm={6} md={4} key={firm._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {firm.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Phone: {firm.phone || "N/A"}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Address: {firm.address || "N/A"}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    onClick={() => handleOpen(firm)}
                    startIcon={<EditIcon />}>
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleDelete(firm._id)}
                    startIcon={<DeleteIcon />}>
                    Delete
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
};

export default Firms;
