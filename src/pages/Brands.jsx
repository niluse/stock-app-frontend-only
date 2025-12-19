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
import BrandModal from "../components/BrandModal";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const Brands = () => {
  const { getStocks, deleteStock } = useStockCalls();
  const { brands, loading } = useSelector((state) => state.stock);
  const [open, setOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState(null);

  useEffect(() => {
    getStocks("brands");
  }, []); // eslint-disable-line

  const handleOpen = (brand = null) => {
    setSelectedBrand(brand);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedBrand(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this brand?")) {
      deleteStock("brands", id);
    }
  };

  return (
    <Box>
      <Typography variant="h5" color="error" mb={3}>
        Brands
      </Typography>
      <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 3 }}>
        New Brand
      </Button>

      <BrandModal open={open} handleClose={handleClose} brand={selectedBrand} />

      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Grid container spacing={3}>
          {brands.map((brand) => (
            <Grid item xs={12} sm={6} md={4} key={brand._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {brand.name}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    onClick={() => handleOpen(brand)}
                    startIcon={<EditIcon />}>
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleDelete(brand._id)}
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

export default Brands;
