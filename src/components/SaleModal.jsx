import { Modal, Box, TextField, Button, MenuItem } from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import useStockCalls from "../service/useStockCalls";
import { useSelector } from "react-redux";

const saleSchema = Yup.object().shape({
  productId: Yup.string().required("Product is required"),
  brandId: Yup.string().required("Brand is required"),
  quantity: Yup.number()
    .positive("Must be positive")
    .required("Quantity is required"),
  price: Yup.number()
    .positive("Must be positive")
    .required("Price is required"),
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

const SaleModal = ({ open, handleClose, sale }) => {
  const { postStock, putStock } = useStockCalls();
  const { products, brands } = useSelector((state) => state.stock);

  const initialValues = {
    productId: sale?.productId || "",
    brandId: sale?.brandId || "",
    quantity: sale?.quantity || "",
    price: sale?.price || "",
  };

  const handleSubmit = (values) => {
    const amount = values.quantity * values.price;
    if (sale) {
      putStock("sales", { ...values, amount, _id: sale._id });
    } else {
      postStock("sales", { ...values, amount });
    }
    handleClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Formik
          initialValues={initialValues}
          validationSchema={saleSchema}
          onSubmit={handleSubmit}
          enableReinitialize>
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <TextField
                fullWidth
                select
                label="Product"
                name="productId"
                value={values.productId}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.productId && Boolean(errors.productId)}
                helperText={touched.productId && errors.productId}
                margin="normal">
                {products.map((product) => (
                  <MenuItem key={product._id} value={product._id}>
                    {product.name} (Stock: {product.quantity})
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
              <TextField
                fullWidth
                label="Quantity"
                name="quantity"
                type="number"
                value={values.quantity}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.quantity && Boolean(errors.quantity)}
                helperText={touched.quantity && errors.quantity}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Price"
                name="price"
                type="number"
                value={values.price}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.price && Boolean(errors.price)}
                helperText={touched.price && errors.price}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Amount"
                value={
                  values.quantity && values.price
                    ? (values.quantity * values.price).toFixed(2)
                    : "0.00"
                }
                margin="normal"
                disabled
              />
              <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
                <Button type="submit" variant="contained" fullWidth>
                  {sale ? "Update" : "Create"}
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

export default SaleModal;
