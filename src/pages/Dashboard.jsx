import React from "react";
import {
  Box,
  Grid,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  List,
  ListItem,
  ListItemText,
  Stack,
} from "@mui/material";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import RevenueChart from "../charts/RevenueChart";
import GrowthChart from "../charts/GrowthChart";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
  ZoomableGroup
} from "react-simple-maps";

const Dashboard = () => {
  const products = [
    { name: "ASOS Ridley High Waist", price: 79, qty: 82, amount: 6518 },
    { name: "Marco Lightweight Shirt", price: 129, qty: 37, amount: 4755 },
    { name: "Half Sleeve Shirt", price: 40, qty: 64, amount: 2559 },
    { name: "Lightweight Jacket", price: 20, qty: 184, amount: 3680 },
    { name: "Marco Shoes", price: 79, qty: 64, amount: 1966 },
  ];

  const locations = [
    { city: "New York", value: "72K", coordinates: [-74.006, 40.7128] },
    { city: "San Francisco", value: "39K", coordinates: [-122.4194, 37.7749] },
    { city: "Sydney", value: "25K", coordinates: [151.2093, -33.8688] },
    { city: "Singapore", value: "61K", coordinates: [103.8198, 1.3521] },
  ];

  const salesData = [
    { name: "Affiliate", value: 400 },
    { name: "Direct", value: 300 },
    { name: "E-mail", value: 200 },
    { name: "Sponsored", value: 100 },
  ];

  const COLORS = ["#4caf50", "#1976d2", "#9c27b0", "#ff9800"];

  // URL to the world map GeoJSON data
  const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

  return (
    <Box p={4} sx={{ width: '170%' }}> 
      <Typography variant="h5" gutterBottom>
        eCommerce
      </Typography>

      <Grid container spacing={4} sx={{ width: '100%' }}> 
        {[
          { title: "Customers", value: "3,781", color: "primary.main" },
          { title: "Orders", value: "1,219", color: "secondary.main" },
          { title: "Revenue", value: "$695", color: "success.main" },
          { title: "Growth", value: "30.1%", color: "error.main" },
        ].map((item, index) => (
          <Grid size={{ xs: 12, md: 3 }} key={index}>
            <Paper 
              elevation={3} 
              sx={{ 
                p: 3, 
                textAlign: "center", 
                height: "100%", 
                minHeight: 120, 
                display: "flex", 
                flexDirection: "column", 
                justifyContent: "space-between" 
              }}
            >
              <Typography variant="h6">{item.title}</Typography>
              <Typography variant="h4" sx={{ color: item.color }}>
                {item.value}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ marginTop: "auto" }}>
                vs last week
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={4} mt={2} sx={{ width: '100%' }}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={3} sx={{ p: 3, height: 400, minHeight: 350 }}>
            <Typography variant="h6" gutterBottom>
              Revenue
            </Typography>
            <RevenueChart />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={3} sx={{ p: 3, height: 400, minHeight: 350 }}>
            <Typography variant="h6" gutterBottom>
              Projections vs Actuals
            </Typography>
            <GrowthChart />
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={4} mt={2} sx={{ width: '100%' }}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper elevation={3} sx={{ p: 3, minHeight: 300 }}>
            <Typography variant="h6" gutterBottom>
              Top Selling Products
            </Typography>
            <Table sx={{ minWidth: 400, minHeight: 700 }}> 
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: "bold", maxWidth: 250 }}>Name</TableCell>
                  <TableCell sx={{ fontWeight: "bold", textAlign: "right" }}>Price</TableCell>
                  <TableCell sx={{ fontWeight: "bold", textAlign: "right" }}>Quantity</TableCell>
                  <TableCell sx={{ fontWeight: "bold", textAlign: "right" }}>Amount</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((row, i) => (
                  <TableRow key={i}>
                    <TableCell sx={{ 
                      maxWidth: 250, 
                      wordWrap: "break-word", 
                      overflow: "hidden", 
                      textOverflow: "ellipsis",
                      whiteSpace: "normal"
                    }}>
                      {row.name}
                    </TableCell>
                    <TableCell sx={{ textAlign: "right" }}>${row.price}</TableCell>
                    <TableCell sx={{ textAlign: "right" }}>{row.qty}</TableCell>
                    <TableCell sx={{ textAlign: "right" }}>${row.amount.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Stack spacing={3}> 
            <Paper elevation={3} sx={{ p: 3, minHeight: 350 }}>
              <Typography variant="h6" gutterBottom>
                Revenue by Location
              </Typography>
              <Box sx={{ width: "100%", height: 250 }}>
                <ComposableMap
                  projection="geoMercator"
                  projectionConfig={{
                    scale: 100,
                    center: [0, 20]
                  }}
                >
                  <ZoomableGroup center={[0, 0]} zoom={1}>
                    <Geographies geography={geoUrl}>
                      {({ geographies }) =>
                        geographies.map((geo) => (
                          <Geography
                            key={geo.rsmKey}
                            geography={geo}
                            fill="#EAEAEC"
                            stroke="#D6D6DA"
                          />
                        ))
                      }
                    </Geographies>
                    {locations.map(({ city, coordinates, value }, index) => (
                      <Marker key={city} coordinates={coordinates}>
                        <circle
                          r={6 + (parseInt(value) / 1000)} 
                          fill={COLORS[index % COLORS.length]}
                          stroke="#fff"
                          strokeWidth={2}
                        />
                        <text
                          textAnchor="middle"
                          y={-10}
                          style={{ fontFamily: "system-ui", fill: "#5D5A6D", fontSize: "10px" }}
                        >
                          {city}
                        </text>
                      </Marker>
                    ))}
                  </ZoomableGroup>
                </ComposableMap>
              </Box>
              <List dense sx={{ mt: 1 }}>
                {locations.map((loc, i) => (
                  <ListItem key={i} sx={{ 
                    display: "flex", 
                    justifyContent: "space-between", 
                    alignItems: "center",
                    py: 0.5 
                  }}>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          backgroundColor: COLORS[i % COLORS.length],
                          mr: 1
                        }}
                      />
                      <ListItemText 
                        primary={loc.city} 
                        sx={{ 
                          minWidth: 0, 
                          marginRight: 2,
                          flex: 1
                        }} 
                      />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>{loc.value}</Typography>
                  </ListItem>
                ))}
              </List>
            </Paper>

            <Paper elevation={3} sx={{ p: 3, minHeight: 250 }}>
              <Typography variant="h6" gutterBottom>
                Total Sales
              </Typography>
              <Box sx={{ width: "100%", height: 200, position: "relative", mt: 1 }}>
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={salesData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      labelStyle={{ fontSize: '12px', fill: '#000' }}
                    
                      position="outside"
                    >
                      {salesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            </Paper>

            <Paper elevation={3} sx={{ p: 3, minHeight: 150 }}>
              <Typography variant="h6" gutterBottom>
                Quick Stats
              </Typography>
              <Stack spacing={1}>
                <Typography sx={{ display: "flex", justifyContent: "space-between" }}>
                  Registered Devices: <b>1,240</b>
                </Typography>
                <Typography sx={{ display: "flex", justifyContent: "space-between" }}>
                  Active Devices: <b>1,083</b>
                </Typography>
                <Typography sx={{ display: "flex", justifyContent: "space-between" }}>
                  Inactive Devices: <b>157</b>
                </Typography>
              </Stack>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;