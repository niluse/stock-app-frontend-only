// Mock data initialization
export const initializeMockData = () => {
  const existingData = localStorage.getItem("stockAppData");
  if (existingData) {
    return JSON.parse(existingData);
  }

  const mockData = {
    categories: [
      { _id: "1", name: "Electronics", createdAt: "2025-01-01" },
      { _id: "2", name: "Clothing", createdAt: "2025-01-01" },
      { _id: "3", name: "Food & Beverages", createdAt: "2025-01-01" },
    ],
    brands: [
      { _id: "1", name: "Samsung", image: "", createdAt: "2025-01-01" },
      { _id: "2", name: "Apple", image: "", createdAt: "2025-01-01" },
      { _id: "3", name: "Nike", image: "", createdAt: "2025-01-01" },
      { _id: "4", name: "Adidas", image: "", createdAt: "2025-01-01" },
      { _id: "5", name: "Coca-Cola", image: "", createdAt: "2025-01-01" },
    ],
    firms: [
      {
        _id: "1",
        name: "Tech Wholesale Inc.",
        phone: "+1-555-0101",
        address: "123 Tech St, Silicon Valley",
        image: "",
        createdAt: "2025-01-01",
      },
      {
        _id: "2",
        name: "Fashion Distributors",
        phone: "+1-555-0102",
        address: "456 Fashion Ave, New York",
        image: "",
        createdAt: "2025-01-01",
      },
      {
        _id: "3",
        name: "Global Suppliers Co.",
        phone: "+1-555-0103",
        address: "789 Trade Blvd, Los Angeles",
        image: "",
        createdAt: "2025-01-01",
      },
    ],
    products: [
      {
        _id: "1",
        categoryId: "1",
        brandId: "1",
        name: "Samsung Galaxy S24",
        quantity: 45,
        createdAt: "2025-01-15",
      },
      {
        _id: "2",
        categoryId: "1",
        brandId: "2",
        name: "iPhone 15 Pro",
        quantity: 32,
        createdAt: "2025-01-15",
      },
      {
        _id: "3",
        categoryId: "2",
        brandId: "3",
        name: "Nike Air Max",
        quantity: 78,
        createdAt: "2025-01-16",
      },
      {
        _id: "4",
        categoryId: "2",
        brandId: "4",
        name: "Adidas Ultraboost",
        quantity: 56,
        createdAt: "2025-01-16",
      },
      {
        _id: "5",
        categoryId: "3",
        brandId: "5",
        name: "Coca-Cola 500ml",
        quantity: 250,
        createdAt: "2025-01-17",
      },
      {
        _id: "6",
        categoryId: "1",
        brandId: "1",
        name: 'Samsung Smart TV 55"',
        quantity: 18,
        createdAt: "2025-01-18",
      },
      {
        _id: "7",
        categoryId: "1",
        brandId: "2",
        name: 'MacBook Pro 16"',
        quantity: 12,
        createdAt: "2025-01-18",
      },
      {
        _id: "8",
        categoryId: "2",
        brandId: "3",
        name: "Nike Running Shorts",
        quantity: 95,
        createdAt: "2025-01-19",
      },
    ],
    purchases: [
      {
        _id: "1",
        userId: "user1",
        firmId: "1",
        brandId: "1",
        productId: "1",
        quantity: 50,
        price: 800,
        amount: 40000,
        createdAt: "2025-01-20",
      },
      {
        _id: "2",
        userId: "user1",
        firmId: "1",
        brandId: "2",
        productId: "2",
        quantity: 40,
        price: 1000,
        amount: 40000,
        createdAt: "2025-01-21",
      },
      {
        _id: "3",
        userId: "user1",
        firmId: "2",
        brandId: "3",
        productId: "3",
        quantity: 100,
        price: 80,
        amount: 8000,
        createdAt: "2025-01-22",
      },
      {
        _id: "4",
        userId: "user1",
        firmId: "2",
        brandId: "4",
        productId: "4",
        quantity: 80,
        price: 90,
        amount: 7200,
        createdAt: "2025-01-23",
      },
      {
        _id: "5",
        userId: "user1",
        firmId: "3",
        brandId: "5",
        productId: "5",
        quantity: 500,
        price: 1.5,
        amount: 750,
        createdAt: "2025-01-24",
      },
      {
        _id: "6",
        userId: "user1",
        firmId: "1",
        brandId: "1",
        productId: "6",
        quantity: 25,
        price: 600,
        amount: 15000,
        createdAt: "2025-01-25",
      },
      {
        _id: "7",
        userId: "user1",
        firmId: "1",
        brandId: "2",
        productId: "7",
        quantity: 15,
        price: 2000,
        amount: 30000,
        createdAt: "2025-01-26",
      },
    ],
    sales: [
      {
        _id: "1",
        userId: "user1",
        brandId: "1",
        productId: "1",
        quantity: 5,
        price: 1200,
        amount: 6000,
        createdAt: "2025-02-01",
      },
      {
        _id: "2",
        userId: "user1",
        brandId: "2",
        productId: "2",
        quantity: 8,
        price: 1500,
        amount: 12000,
        createdAt: "2025-02-02",
      },
      {
        _id: "3",
        userId: "user1",
        brandId: "3",
        productId: "3",
        quantity: 22,
        price: 120,
        amount: 2640,
        createdAt: "2025-02-03",
      },
      {
        _id: "4",
        userId: "user1",
        brandId: "4",
        productId: "4",
        quantity: 24,
        price: 130,
        amount: 3120,
        createdAt: "2025-02-04",
      },
      {
        _id: "5",
        userId: "user1",
        brandId: "5",
        productId: "5",
        quantity: 250,
        price: 2.5,
        amount: 625,
        createdAt: "2025-02-05",
      },
      {
        _id: "6",
        userId: "user1",
        brandId: "1",
        productId: "6",
        quantity: 7,
        price: 900,
        amount: 6300,
        createdAt: "2025-02-06",
      },
      {
        _id: "7",
        userId: "user1",
        brandId: "2",
        productId: "7",
        quantity: 3,
        price: 2800,
        amount: 8400,
        createdAt: "2025-02-07",
      },
      {
        _id: "8",
        userId: "user1",
        brandId: "3",
        productId: "8",
        quantity: 5,
        price: 45,
        amount: 225,
        createdAt: "2025-02-08",
      },
    ],
  };

  localStorage.setItem("stockAppData", JSON.stringify(mockData));
  return mockData;
};

export const getMockData = (key) => {
  const data = JSON.parse(localStorage.getItem("stockAppData") || "{}");
  return data[key] || [];
};

export const setMockData = (key, value) => {
  const data = JSON.parse(localStorage.getItem("stockAppData") || "{}");
  data[key] = value;
  localStorage.setItem("stockAppData", JSON.stringify(data));
};

export const generateId = () => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};
