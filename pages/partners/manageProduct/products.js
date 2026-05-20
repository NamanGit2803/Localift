import React from 'react'
import styles from '@/styles/Partners/products.module.css'
// import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';
import { styled, alpha } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import InputBase from '@mui/material/InputBase';
import Table from '@mui/joy/Table';
import Button from '@mui/material/Button';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import Box from '@mui/material/Box';

import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import AddIcon from '@mui/icons-material/Add';


const columns = [
    { id: 'image', label: 'Image', minWidth: 50 },
    { id: 'id', label: 'Id', minWidth: 60 },
    {
        id: 'name',
        label: 'Name',
        minWidth: 80,
    },
    {
        id: 'category',
        label: 'Category',
        minWidth: 50,
    },
    {
        id: 'size',
        label: 'Size',
        minWidth: 40
    },
    {
        id: 'price',
        label: 'Price',
        minWidth: 40
    },
    {
        id: 'action',
        label: 'Action',
        minWidth: 50
    },
];

const columns2 = [
    { id: 'image', label: 'Image', minWidth: 40 },
    { id: 'id', label: 'Id', minWidth: 60 },
    {
        id: 'name',
        label: 'Name',
        minWidth: 80,
    },
    {
        id: 'size',
        label: 'Size',
        minWidth: 40
    },
    {
        id: 'price',
        label: 'Price',
        minWidth: 40
    },
    {
        id: 'action',
        label: 'Action',
        minWidth: 50
    },
];


// table row 
const StyledTableCell = styled(TableCell)(({ theme }) => ({
    [`&.${tableCellClasses.head}`]: {
        backgroundColor: theme.palette.common.black,
        color: theme.palette.common.white,
    },
    [`&.${tableCellClasses.body}`]: {
        fontSize: 14,
    },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({

    // hide last border
    '&:last-child td, &:last-child th': {
        border: 0,
    },
}));


// search bar 
const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.primary.light, 0.15),
    '&:hover': {
        backgroundColor: alpha(theme.palette.primary.light, 0.25),
    },
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
        marginLeft: theme.spacing(1),
        width: 'auto',
    },
    height: '40px'
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    width: '100%',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        // vertical padding + font size from searchIcon
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        transition: theme.transitions.create('width'),
        [theme.breakpoints.up('sm')]: {
            width: '12ch',
            '&:focus': {
                width: '20ch',
            },
        },
    },
}));



const products = ({ }) => {


    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [userData, setUserData] = useState([])
    const [userData2, setUserData2] = useState([])
    const [search, setSearch] = useState('')
    const [usersCount, setUsersCount] = useState(0)
    const [value, setValue] = useState('1')
    const [value2, setValue2] = useState(0)

    const router = useRouter()

    // page change function 
    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    // row per page function 
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };


    // useEffect for fetch all users data
    useEffect(() => {

        // fetch data 
        const data = async () => {
            await axios.post(`${process.env.NEXT_PUBLIC_HOST}/api/Protected/getAllUsers`, {
                data: localStorage.getItem('token')
            }).then((response) => {
                setUserData(response.data.users.reverse())
                setUserData2(response.data.users)
                setUsersCount(response.data.users.length)
            }).catch((error) => {
                console.log(error);
            });
        }

        // verify admin 
        // const verifyAdmin = async () => {
        //     await axios.post(`${process.env.NEXT_PUBLIC_HOST}/api/Protected/adminVerify`, {
        //         data: localStorage.getItem('token')
        //     }).then((response) => {
        //         if (response.data.success == true) {
        //             return
        //         }
        //         else {
        //             router.push(`${process.env.NEXT_PUBLIC_HOST}`)
        //         }
        //     }).catch((error) => {
        //         console.log(error);
        //     });
        // }

        data()
        // if (localStorage.getItem('token')) {
        //     // verifyAdmin()
        //     // data()
        // }
        // else {
        //     router.push(process.env.NEXT_PUBLIC_HOST)
        // }

    }, [router.query])


    // handle search 
    useEffect(() => {

        let searchData = userData2.filter((data) => {
            return (data.name == undefined ? null : data.name.toLowerCase().includes(search.toLowerCase()))
        })

        if (searchData.length == 0) {
            searchData = userData2.filter((data) => {
                return data.mobile.startsWith(search)
            })
        }

        if (search == '') {
            setUserData(userData2)
            setUsersCount(userData2.length)
            return
        }

        setUserData(searchData)
        setUsersCount(searchData.length)

    }, [search])

    // for tab change 
    const tabChange = (event, newValue) => {
        setValue(newValue);
    };

    const tab2Change = (event, newValue) => {
        setValue2(newValue);
    };





    return (
        <section className={styles.container}>
            <div className={styles.subContainer}>
                {/* search bar  */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginRight: '5%', padding: '5px 0' }}>
                    {/* count  */}
                    {/* <div className={styles.usersCount}>Total Products: {usersCount}</div> */}

                    {/* tabs  */}
                    <TabContext value={value}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <TabList onChange={tabChange} aria-label="lab API tabs example">
                                <Tab label="All Products" value="1" />
                                <Tab label="Category" value="2" />
                                <Tab label="Item Three" value="3" />
                            </TabList>
                        </Box>
                    </TabContext>
                    {/* action bar  */}
                    <div style={{ display: 'flex', flexDirection: 'row', columnGap: '10px' }}>
                        <Search>
                            <SearchIconWrapper>
                                <SearchIcon />
                            </SearchIconWrapper>
                            <StyledInputBase
                                placeholder="Search…"
                                inputProps={{ 'aria-label': 'search' }}
                                value={search}
                                onChange={(e) => { setSearch(e.target.value) }}
                            />
                        </Search>

                        {/* add product button  */}
                        <Button onClick={(e)=>{router.push(`${process.env.NEXT_PUBLIC_PARTNERS}/manageProduct/addProducts`)}} sx={{ height: '40px' }} startIcon={<AddIcon />} variant="outlined">Add Product</Button>
                    </div>
                </div>

                {/* data table for all product  */}
                {value == 1 && <TableContainer sx={{ maxHeight: '100%' }}>
                    <Table stickyHeader aria-label="sticky table" size='lg'>
                        <TableHead>
                            <TableRow>
                                {columns.map((column) => (
                                    <TableCell
                                        key={column.id}
                                        align={'left'}
                                        style={{ minWidth: column.minWidth }}
                                    >
                                        {column.label}
                                    </TableCell>
                                ))}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {userData
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((data) => {
                                    return (
                                        <StyledTableRow hover role="checkbox" tabIndex={-1} key={data.mobile}>
                                            {/* image  */}
                                            <StyledTableCell align={'left'}>
                                                {data.name == undefined ? '━' : data.name}
                                            </StyledTableCell>
                                            {/* id  */}
                                            <StyledTableCell key={data.mobile} align={'left'}>
                                                {data.mobile}
                                            </StyledTableCell>
                                            {/* name  */}
                                            <StyledTableCell align={'left'}>
                                                {data.userType}
                                            </StyledTableCell>
                                            {/* category  */}
                                            <StyledTableCell align={'left'}>
                                                {data.userType}
                                            </StyledTableCell>
                                            {/* size  */}
                                            <StyledTableCell align={'left'}>
                                                { }
                                            </StyledTableCell>
                                            {/* price  */}
                                            <StyledTableCell align={'left'}>
                                                {'₹'}
                                            </StyledTableCell>
                                            {/* action cell  */}
                                            <StyledTableCell align={'left'}>
                                                <EditOutlinedIcon sx={{ backgroundColor: '#e0f2f1', borderRadius: '50%', fontSize: '22px', padding: '3px', margin: '2px' }} />
                                                <DeleteForeverOutlinedIcon sx={{ backgroundColor: '#ffcdd2', borderRadius: '50%', fontSize: '22px', padding: '3px', margin: '2px' }} />
                                            </StyledTableCell>
                                        </StyledTableRow>
                                    );
                                })}
                        </TableBody>
                    </Table>
                </TableContainer>}

                {/* data table for categories  */}
                {value == 2 && <div style={{ display: 'flex', overflow: 'hidden' }}><Tabs
                    orientation="vertical"
                    variant="scrollable"
                    value={value2}
                    onChange={tab2Change}
                    aria-label="Vertical tabs example"
                    sx={{ borderRight: 1, borderColor: 'divider', width: '20%' }}>
                    <Tab label="Item One" />
                    <Tab label="Item Two" />
                    <Tab label="Item Three" />
                    <Tab label="Item Four" />
                    <Tab label="Item Five" />
                    <Tab label="Item Six" />
                    <Tab label="Item Seven" />
                    <Tab label="Item Seven" />
                    <Tab label="Item Seven" />
                    <Tab label="Item Seven" />
                    <Tab label="Item Seven" />
                </Tabs>

                    {/* table  */}
                    <TableContainer sx={{ maxHeight: '100%' }}>
                        <Table stickyHeader aria-label="sticky table" size='lg'>
                            <TableHead>
                                <TableRow>
                                    {columns2.map((column) => (
                                        <TableCell
                                            key={column.id}
                                            align={'left'}
                                            style={{ minWidth: column.minWidth }}
                                        >
                                            {column.label}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {userData
                                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                    .map((data) => {
                                        return (
                                            <StyledTableRow hover role="checkbox" tabIndex={-1} key={data.mobile}>
                                                {/* image  */}
                                                <StyledTableCell align={'left'}>
                                                    {data.name == undefined ? '━' : data.name}
                                                </StyledTableCell>
                                                {/* id  */}
                                                <StyledTableCell key={data.mobile} align={'left'}>
                                                    {data.mobile}
                                                </StyledTableCell>
                                                {/* name  */}
                                                <StyledTableCell align={'left'}>
                                                    {data.userType}
                                                </StyledTableCell>
                                                {/* size  */}
                                                <StyledTableCell align={'left'}>
                                                    { }
                                                </StyledTableCell>
                                                {/* price  */}
                                                <StyledTableCell align={'left'}>
                                                    {'₹'}
                                                </StyledTableCell>
                                                {/* action cell  */}
                                                <StyledTableCell align={'left'}>
                                                    <EditOutlinedIcon sx={{ backgroundColor: '#e0f2f1', borderRadius: '50%', fontSize: '22px', padding: '3px', margin: '2px' }} />
                                                    <DeleteForeverOutlinedIcon sx={{ backgroundColor: '#ffcdd2', borderRadius: '50%', fontSize: '22px', padding: '3px', margin: '2px' }} />
                                                </StyledTableCell>
                                            </StyledTableRow>
                                        );
                                    })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
                }

                {/* pagination  */}
                <TablePagination
                    sx={{ height: '100%', backgroundColor: '#fff', border: 0, borderRadius: '10px' }}
                    rowsPerPageOptions={[10, 25, 100]}
                    component="div"
                    count={userData.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </div>
        </section >
    )
}


export default products;