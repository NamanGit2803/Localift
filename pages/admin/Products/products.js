import React from 'react'
import styles from '@/styles/adminUsers.module.css'
import Table from '@mui/material/Table';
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


const columns = [
  { id: 'image', label: 'Image', minWidth: 50 },
  { id: 'id', label: 'Id', minWidth: 100 },
  {
    id: 'name',
    label: 'Name',
    minWidth: 100  ,
  },
  {
    id: 'category',
    label: 'Category',
    minWidth: 60  ,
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
];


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
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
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



const products = ({}) => {


  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [userData, setUserData] = useState([])
  const [userData2, setUserData2] = useState([])
  const [search, setSearch] = useState('')
  const [usersCount, setUsersCount] = useState(0)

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
      await axios.post(`${process.env.NEXT_PUBLIC_HOST}/api/Protected/getAllUsers`,{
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
    const verifyAdmin = async () => {
      await axios.post(`${process.env.NEXT_PUBLIC_HOST}/api/Protected/adminVerify`, {
        data: localStorage.getItem('token')
      }).then((response) => {
        if (response.data.success == true) {
          return
        }
        else {
          router.push(`${process.env.NEXT_PUBLIC_HOST}`)
        }
      }).catch((error) => {
        console.log(error);
      });
    }

    if (localStorage.getItem('token')) {
      verifyAdmin()
      data()
    }
    else {
      router.push(process.env.NEXT_PUBLIC_HOST)
    }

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





  return (
    <section className={styles.container}>
      <div className={styles.subContainer}>
        {/* search bar  */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginRight: '5%', paddingTop: '5px' }}>
          <div className={styles.usersCount}>Products: {usersCount}</div>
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
        </div>
        {/* data table  */}
        <TableContainer sx={{ maxHeight: '100%' }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.align}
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
                      <StyledTableCell align={'left'}>
                        {data.name == undefined ? '━' : data.name}
                      </StyledTableCell>
                      <StyledTableCell key={data.mobile} align={'left'}>
                        {data.mobile}
                      </StyledTableCell>
                      <StyledTableCell align={'left'}>
                        {data.userType}
                      </StyledTableCell>
                      <StyledTableCell align={'left'}>
                        {data.userType}
                      </StyledTableCell>
                      <StyledTableCell align={'left'}>
                        {}
                      </StyledTableCell>
                      <StyledTableCell align={'left'}>
                        {}
                      </StyledTableCell>
                    </StyledTableRow>
                  );
                })}
            </TableBody>
          </Table>
        </TableContainer>
        {/* pagination  */}
        <TablePagination
          sx={{ height: '100%', backgroundColor: '#fff', border: 0, borderRadius: '10px' }}
          rowsPerPageOptions={[25, 50, 100]}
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