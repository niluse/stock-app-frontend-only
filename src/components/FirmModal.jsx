import { Modal, Box, TextField, Button } from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import useStockCalls from "../service/useStockCalls";

const firmSchema = Yup.object().shape({
  name: Yup.string().required("Firm name is required"),
  phone: Yup.string(),
  address: Yup.string(),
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

const FirmModal = ({ open, handleClose, firm }) => {
  const { postStock, putStock } = useStockCalls();

  const initialValues = {
    name: firm?.name || "",
    phone: firm?.phone || "",
    address: firm?.address || "",
  };

  const handleSubmit = (values) => {
    if (firm) {
      putStock("firms", { ...values, _id: firm._id });
    } else {
      postStock("firms", values);
    }
    handleClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Formik
          initialValues={initialValues}
          validationSchema={firmSchema}
          onSubmit={handleSubmit}
          enableReinitialize>
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <TextField
                fullWidth
                label="Firm Name"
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
                label="Phone"
                name="phone"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Address"
                name="address"
                value={values.address}
                onChange={handleChange}
                onBlur={handleBlur}
                margin="normal"
                multiline
                rows={3}
              />
              <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
                <Button type="submit" variant="contained" fullWidth>
                  {firm ? "Update" : "Create"}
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

export default FirmModal;
