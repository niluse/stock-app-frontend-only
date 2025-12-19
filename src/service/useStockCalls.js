import { useDispatch } from "react-redux";
import {
  fetchStart,
  getStocksSuccess,
  fetchFail,
} from "../features/stockSlice";
import { toastSuccessNotify, toastErrorNotify } from "../helper/ToastNotify";
import {
  getMockData,
  setMockData,
  generateId,
  initializeMockData,
} from "../utils/mockData";

const useStockCalls = () => {
  const dispatch = useDispatch();

  // Initialize mock data on first load
  initializeMockData();

  const getStocks = async (url) => {
    dispatch(fetchStart());
    try {
      const data = getMockData(url);

      // Populate related data for display
      let enrichedData = data;
      if (url === "products") {
        const categories = getMockData("categories");
        const brands = getMockData("brands");
        enrichedData = data.map((product) => ({
          ...product,
          category:
            categories.find((c) => c._id === product.categoryId)?.name || "",
          brand: brands.find((b) => b._id === product.brandId)?.name || "",
        }));
      } else if (url === "purchases") {
        const firms = getMockData("firms");
        const brands = getMockData("brands");
        const products = getMockData("products");
        enrichedData = data.map((purchase) => ({
          ...purchase,
          firm: firms.find((f) => f._id === purchase.firmId)?.name || "",
          brand: brands.find((b) => b._id === purchase.brandId)?.name || "",
          product:
            products.find((p) => p._id === purchase.productId)?.name || "",
        }));
      } else if (url === "sales") {
        const brands = getMockData("brands");
        const products = getMockData("products");
        enrichedData = data.map((sale) => ({
          ...sale,
          brand: brands.find((b) => b._id === sale.brandId)?.name || "",
          product: products.find((p) => p._id === sale.productId)?.name || "",
        }));
      }

      dispatch(getStocksSuccess({ url, apiData: enrichedData }));
    } catch (error) {
      dispatch(fetchFail());
      toastErrorNotify(`Failed to fetch ${url}`);
    }
  };

  const deleteStock = async (url, id) => {
    dispatch(fetchStart());
    try {
      const data = getMockData(url);
      const filtered = data.filter((item) => item._id !== id);
      setMockData(url, filtered);
      toastSuccessNotify(`${url} deleted successfully`);
      getStocks(url);
    } catch (error) {
      dispatch(fetchFail());
      toastErrorNotify(`Failed to delete ${url}`);
    }
  };

  const postStock = async (url, info) => {
    dispatch(fetchStart());
    try {
      const data = getMockData(url);
      const newItem = {
        ...info,
        _id: generateId(),
        createdAt: new Date().toISOString(),
      };

      // Handle stock updates for purchases and sales
      if (url === "purchases") {
        updateProductQuantity(info.productId, parseInt(info.quantity), "add");
      } else if (url === "sales") {
        const canSell = checkStockAvailability(
          info.productId,
          parseInt(info.quantity)
        );
        if (!canSell) {
          toastErrorNotify("Insufficient stock!");
          dispatch(fetchFail());
          return;
        }
        updateProductQuantity(
          info.productId,
          parseInt(info.quantity),
          "subtract"
        );
      }

      data.push(newItem);
      setMockData(url, data);
      toastSuccessNotify(`${url} created successfully`);
      getStocks(url);
      if (url === "purchases" || url === "sales") {
        getStocks("products");
      }
    } catch (error) {
      dispatch(fetchFail());
      toastErrorNotify(`Failed to create ${url}`);
    }
  };

  const putStock = async (url, info) => {
    dispatch(fetchStart());
    try {
      const data = getMockData(url);
      const index = data.findIndex((item) => item._id === info._id);

      if (index !== -1) {
        // Handle stock updates for purchases and sales
        if (url === "purchases") {
          const oldQuantity = data[index].quantity;
          const quantityDiff = parseInt(info.quantity) - oldQuantity;
          if (quantityDiff !== 0) {
            updateProductQuantity(
              info.productId,
              Math.abs(quantityDiff),
              quantityDiff > 0 ? "add" : "subtract"
            );
          }
        } else if (url === "sales") {
          const oldQuantity = data[index].quantity;
          const quantityDiff = parseInt(info.quantity) - oldQuantity;
          if (quantityDiff !== 0) {
            const canUpdate = checkStockAvailability(
              info.productId,
              quantityDiff
            );
            if (!canUpdate && quantityDiff > 0) {
              toastErrorNotify("Insufficient stock!");
              dispatch(fetchFail());
              return;
            }
            updateProductQuantity(
              info.productId,
              Math.abs(quantityDiff),
              quantityDiff > 0 ? "subtract" : "add"
            );
          }
        }

        data[index] = {
          ...data[index],
          ...info,
          updatedAt: new Date().toISOString(),
        };
        setMockData(url, data);
        toastSuccessNotify(`${url} updated successfully`);
        getStocks(url);
        if (url === "purchases" || url === "sales") {
          getStocks("products");
        }
      }
    } catch (error) {
      dispatch(fetchFail());
      toastErrorNotify(`Failed to update ${url}`);
    }
  };

  const updateProductQuantity = (productId, quantity, operation) => {
    const products = getMockData("products");
    const index = products.findIndex((p) => p._id === productId);
    if (index !== -1) {
      if (operation === "add") {
        products[index].quantity += quantity;
      } else {
        products[index].quantity -= quantity;
      }
      setMockData("products", products);
    }
  };

  const checkStockAvailability = (productId, quantity) => {
    const products = getMockData("products");
    const product = products.find((p) => p._id === productId);
    return product && product.quantity >= quantity;
  };

  return { getStocks, deleteStock, postStock, putStock };
};

export default useStockCalls;
