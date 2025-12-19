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
import CategoryModal from "../components/CategoryModal";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const Categories = () => {
  const { getStocks, deleteStock } = useStockCalls();
  const { categories, loading } = useSelector((state) => state.stock);
  const [open, setOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    getStocks("categories");
  }, []); // eslint-disable-line

  const handleOpen = (category = null) => {
    setSelectedCategory(category);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedCategory(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      deleteStock("categories", id);
    }
  };

  return (
    <Box>
      <Typography variant="h5" color="error" mb={3}>
        Categories
      </Typography>
      <Button variant="contained" onClick={() => handleOpen()} sx={{ mb: 3 }}>
        New Category
      </Button>

      <CategoryModal
        open={open}
        handleClose={handleClose}
        category={selectedCategory}
      />

      {loading ? (
        <Typography>Loading...</Typography>
      ) : (
        <Grid container spacing={3}>
          {categories.map((category) => (
            <Grid item xs={12} sm={6} md={4} key={category._id}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {category.name}
                  </Typography>
                </CardContent>
                <CardActions>
                  <Button
                    size="small"
                    onClick={() => handleOpen(category)}
                    startIcon={<EditIcon />}>
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleDelete(category._id)}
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

export default Categories;
