import React from "react";
import { Box, Typography, Chip } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";


const rows = [
  { id: 1, customer: "John Doe", product: "Laptop", amount: 1200, status: "In Progress" },
  { id: 2, customer: "Jane Smith", product: "Phone", amount: 800, status: "Complete" },
  { id: 3, customer: "Mike Johnson", product: "Tablet", amount: 600, status: "Pending" },
  { id: 4, customer: "Emily Davis", product: "Monitor", amount: 350, status: "Approved" },
  { id: 5, customer: "Robert Brown", product: "Keyboard", amount: 75, status: "Rejected" },
];


const columns = [
  { field: "id", headerName: "ID", width: 90 },
  { field: "customer", headerName: "Customer", width: 200 },
  { field: "product", headerName: "Product", width: 200 },
  {
    field: "amount",
    headerName: "Amount",
    width: 150,
    renderCell: (params) => `$${params.value}`,
  },
  {
    field: "status",
    headerName: "Status",
    width: 180,
    renderCell: (params) => {
      const statusColors = {
        "In Progress": "info",
        Complete: "success",
        Pending: "warning",
        Approved: "primary",
        Rejected: "error",
      };
      return <Chip label={params.value} color={statusColors[params.value]} />;
    },
  },
];

const Orders = () => {
  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom>
        Orders
      </Typography>
      <Box sx={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={5}
          rowsPerPageOptions={[5]}
          disableSelectionOnClick
        />
      </Box>
    </Box>
  );
};

export default Orders;
