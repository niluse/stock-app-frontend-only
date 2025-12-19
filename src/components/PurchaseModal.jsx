import { Modal, Box, TextField, Button, MenuItem } from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import useStockCalls from "../service/useStockCalls";
import { useSelector } from "react-redux";

const purchaseSchema = Yup.object().shape({
  firmId: Yup.string().required("Firm is required"),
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

const PurchaseModal = ({ open, handleClose, purchase }) => {
  const { postStock, putStock } = useStockCalls();
  const { products, brands, firms } = useSelector((state) => state.stock);

  const initialValues = {
    firmId: purchase?.firmId || "",
    productId: purchase?.productId || "",
    brandId: purchase?.brandId || "",
    quantity: purchase?.quantity || "",
    price: purchase?.price || "",
  };

  const handleSubmit = (values) => {
    const amount = values.quantity * values.price;
    if (purchase) {
      putStock("purchases", { ...values, amount, _id: purchase._id });
    } else {
      postStock("purchases", { ...values, amount });
    }
    handleClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Formik
          initialValues={initialValues}
          validationSchema={purchaseSchema}
          onSubmit={handleSubmit}
          enableReinitialize>
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <TextField
                fullWidth
                select
                label="Firm"
                name="firmId"
                value={values.firmId}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.firmId && Boolean(errors.firmId)}
                helperText={touched.firmId && errors.firmId}
                margin="normal">
                {firms.map((firm) => (
                  <MenuItem key={firm._id} value={firm._id}>
                    {firm.name}
                  </MenuItem>
                ))}
              </TextField>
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
                    {product.name}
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
                  {purchase ? "Update" : "Create"}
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

export default PurchaseModal;
