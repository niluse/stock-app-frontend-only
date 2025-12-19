import { Modal, Box, TextField, Button, MenuItem } from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import useStockCalls from "../service/useStockCalls";
import { useSelector } from "react-redux";

const productSchema = Yup.object().shape({
  name: Yup.string().required("Product name is required"),
  categoryId: Yup.string().required("Category is required"),
  brandId: Yup.string().required("Brand is required"),
});

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

const ProductModal = ({ open, handleClose, product }) => {
  const { postStock, putStock } = useStockCalls();
  const { categories, brands } = useSelector((state) => state.stock);

  const initialValues = {
    name: product?.name || "",
    categoryId: product?.categoryId || "",
    brandId: product?.brandId || "",
  };

  const handleSubmit = (values) => {
    if (product) {
      putStock("products", { ...values, _id: product._id });
    } else {
      postStock("products", { ...values, quantity: 0 });
    }
    handleClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Formik
          initialValues={initialValues}
          validationSchema={productSchema}
          onSubmit={handleSubmit}
          enableReinitialize>
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <TextField
                fullWidth
                label="Product Name"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name && Boolean(errors.name)}
                helperText={touched.name && errors.name}
                margin="normal"
              />
              <TextField
                fullWidth
                select
                label="Category"
                name="categoryId"
                value={values.categoryId}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.categoryId && Boolean(errors.categoryId)}
                helperText={touched.categoryId && errors.categoryId}
                margin="normal">
                {categories.map((cat) => (
                  <MenuItem key={cat._id} value={cat._id}>
                    {cat.name}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                select
                label="Brand"
                name="brandId"
                value={values.brandId}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.brandId && Boolean(errors.brandId)}
                helperText={touched.brandId && errors.brandId}
                margin="normal">
                {brands.map((brand) => (
                  <MenuItem key={brand._id} value={brand._id}>
                    {brand.name}
                  </MenuItem>
                ))}
              </TextField>
              <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
                <Button type="submit" variant="contained" fullWidth>
                  {product ? "Update" : "Create"}
                </Button>
                <Button onClick={handleClose} variant="outlined" fullWidth>
                  Cancel
                </Button>
              </Box>
            </Form>
          )}
        </Formik>
      </Box>
    </Modal>
  );
};

export default ProductModal;
