import React from 'react'
import { Outlet } from 'react-router-dom'
import { Box, Toolbar } from '@mui/material'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'


export default function MainLayout() {
const [open, setOpen] = React.useState(true)


return (
<Box sx={{ display: 'flex' }}>
<Sidebar open={open} onToggle={() => setOpen(s => !s)} />


<Box component="main" sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
<Topbar onToggleSidebar={() => setOpen(s => !s)} />
<Toolbar />
<Box sx={{ p: 3 }}>
<Outlet />
</Box>
</Box>
</Box>
)
}