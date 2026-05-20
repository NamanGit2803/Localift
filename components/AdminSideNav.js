import React from 'react'
import Link from 'next/link'
import styles from '@/styles/adminSideNav.module.css'
import { useRouter } from 'next/router'
import { useState, useEffect, useRef } from 'react'

// components 
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import ListSubheader from '@mui/material/ListSubheader';
import DashboardIcon from '@mui/icons-material/Dashboard';
import StoreMallDirectoryIcon from '@mui/icons-material/StoreMallDirectory';
import PersonIcon from '@mui/icons-material/Person';
import BallotIcon from '@mui/icons-material/Ballot';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';

const AdminSideNav = () => {

    const router = useRouter()
    const [selectedIndex, setSelectedIndex] = useState();

    useEffect(() => {
        if (router.pathname == '/admin') {
            setSelectedIndex(0)
        }
        else if (router.pathname == '/admin/Stores/stores') {
            setSelectedIndex(1)
        }
        else if (router.pathname == '/admin/Users/users') {
            setSelectedIndex(2)
        }
        else if (router.pathname == '/admin/Products/products') {
            setSelectedIndex(3)
        } else if (router.pathname == '/admin/Orders/orders') {
            setSelectedIndex(4)
        }
    }, [router.query])


    // active link function 
    const handleListItemClick = (event, index) => {
        event.preventDefault()

        if (index == 0) {
            router.push(`${process.env.NEXT_PUBLIC_ADMIN_HOST}`)
            setSelectedIndex(index);
        } else if (index == 1) {
            router.push(`${process.env.NEXT_PUBLIC_ADMIN_HOST}/Stores/stores`)
            setSelectedIndex(index);
        } else if (index == 2) {
            router.push(`${process.env.NEXT_PUBLIC_ADMIN_HOST}/Users/users`)
            setSelectedIndex(index);
        } else if (index == 3) {
            router.push(`${process.env.NEXT_PUBLIC_ADMIN_HOST}/Products/products`)
            setSelectedIndex(index);
        }else if (index == 4) {
            router.push(`${process.env.NEXT_PUBLIC_ADMIN_HOST}/Orders/orders`)
            setSelectedIndex(index);
        }
    };



    return (
        <div className={styles.adminSideNav}>
            <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                <List component="nav" aria-label="main mailbox folders nested-list-subheader"
                    subheader={
                        <ListSubheader component="div" id="nested-list-subheader">
                            Main Items
                        </ListSubheader>
                    }>
                    {/* home  */}
                    <ListItemButton
                        selected={selectedIndex === 0}
                        onClick={(event) => handleListItemClick(event, 0)}
                    >
                        <ListItemIcon>
                            <DashboardIcon />
                        </ListItemIcon>
                        <ListItemText primary="Home" />
                    </ListItemButton>

                    {/* stores  */}
                    <ListItemButton
                        selected={selectedIndex === 1}
                        onClick={(event) => handleListItemClick(event, 1)}
                    >
                        <ListItemIcon>
                            <StoreMallDirectoryIcon />
                        </ListItemIcon>
                        <ListItemText primary="Stores" />
                    </ListItemButton>

                    {/* users  */}
                    <ListItemButton
                        selected={selectedIndex === 2}
                        onClick={(event) => handleListItemClick(event, 2)}
                    >
                        <ListItemIcon>
                            <PersonIcon />
                        </ListItemIcon>
                        <ListItemText primary="Users" />
                    </ListItemButton>

                    {/* products  */}
                    <ListItemButton
                        selected={selectedIndex === 3}
                        onClick={(event) => handleListItemClick(event, 3)}
                    >
                        <ListItemIcon>
                            <BallotIcon />
                        </ListItemIcon>
                        <ListItemText primary="Products" />
                    </ListItemButton>

                    {/* orders  */}
                    <ListItemButton
                        selected={selectedIndex === 4}
                        onClick={(event) => handleListItemClick(event, 4)}
                    >
                        <ListItemIcon>
                            <FactCheckOutlinedIcon />
                        </ListItemIcon>
                        <ListItemText primary="Orders" />
                    </ListItemButton>
                </List>
                <Divider />
                <List component="nav" aria-label="secondary mailbox folder">
                    <ListItemButton
                        selected={selectedIndex === 9}
                        onClick={(event) => handleListItemClick(event, 9)}
                    >
                        <ListItemText primary="Trash" />
                    </ListItemButton>
                    <ListItemButton
                        selected={selectedIndex === 8}
                        onClick={(event) => handleListItemClick(event, 8)}
                    >
                        <ListItemText primary="Spam" />
                    </ListItemButton>
                </List>
            </Box>
        </div>
    )
}

export default AdminSideNav