import { useEffect } from "react";
import { Box, Grid, Card, CardContent, Typography } from "@mui/material";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import useStockCalls from "../service/useStockCalls";
import { useSelector } from "react-redux";

const Home = () => {
  const { getStocks } = useStockCalls();
  const { sales, purchases } = useSelector((state) => state.stock);

  useEffect(() => {
    getStocks("sales");
    getStocks("purchases");
  }, []); // eslint-disable-line

  const totalSales = sales.reduce((sum, sale) => sum + sale.amount, 0);
  const totalPurchases = purchases.reduce(
    (sum, purchase) => sum + purchase.amount,
    0
  );
  const profit = totalSales - totalPurchases;

  // Prepare chart data
  const salesData = sales.map((sale) => ({
    date: new Date(sale.createdAt).toLocaleDateString(),
    amount: sale.amount,
  }));

  const purchasesData = purchases.map((purchase) => ({
    date: new Date(purchase.createdAt).toLocaleDateString(),
    amount: purchase.amount,
  }));

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: "#e3f2fd" }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Sales
              </Typography>
              <Typography variant="h4">${totalSales.toFixed(2)}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: "#fff3e0" }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Purchases
              </Typography>
              <Typography variant="h4">${totalPurchases.toFixed(2)}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={4}>
          <Card sx={{ bgcolor: profit >= 0 ? "#e8f5e9" : "#ffebee" }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Profit
              </Typography>
              <Typography
                variant="h4"
                color={profit >= 0 ? "success.main" : "error.main"}>
                ${profit.toFixed(2)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Sales Trend
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#1976d2"
                    fill="#1976d2"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Purchases Trend
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={purchasesData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#ff9800"
                    fill="#ff9800"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Home;
