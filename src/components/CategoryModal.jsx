import { Modal, Box, TextField, Button } from "@mui/material";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import useStockCalls from "../service/useStockCalls";

const categorySchema = Yup.object().shape({
  name: Yup.string().required("Category name is required"),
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

const CategoryModal = ({ open, handleClose, category }) => {
  const { postStock, putStock } = useStockCalls();

  const initialValues = {
    name: category?.name || "",
  };

  const handleSubmit = (values) => {
    if (category) {
      putStock("categories", { ...values, _id: category._id });
    } else {
      postStock("categories", values);
    }
    handleClose();
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Formik
          initialValues={initialValues}
          validationSchema={categorySchema}
          onSubmit={handleSubmit}
          enableReinitialize>
          {({ values, errors, touched, handleChange, handleBlur }) => (
            <Form>
              <TextField
                fullWidth
                label="Category Name"
                name="name"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.name && Boolean(errors.name)}
                helperText={touched.name && errors.name}
                margin="normal"
              />
              <Box sx={{ mt: 2, display: "flex", gap: 2 }}>
                <Button type="submit" variant="contained" fullWidth>
                  {category ? "Update" : "Create"}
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

export default CategoryModal;
