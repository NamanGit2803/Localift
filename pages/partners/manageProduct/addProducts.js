import React from 'react'
import styles from '@/styles/Partners/products.module.css'
import { useState, useEffect, } from 'react';
import axios from 'axios';
import { useRouter } from 'next/router';


import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Input from '@mui/joy/Input';
import Textarea from '@mui/joy/Textarea';
import Select from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import Divider from '@mui/joy/Divider';
import { Box, Paper, IconButton, CircularProgress } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import Grid from '@mui/material/Grid2';
import Autocomplete from '@mui/joy/Autocomplete';
import AutocompleteOption from '@mui/joy/AutocompleteOption';
import ListItemContent from '@mui/joy/ListItemContent';
import { NumericFormat } from 'react-number-format';
import PropTypes from 'prop-types';
import Button from '@mui/material/Button';

// countries 
const countries = [
  { label: 'India', suggested: true },
  { label: 'United Arab Emirates' },
  { label: 'Afghanistan' }, { label: 'Antarctica' }, { label: 'Argentina' }, { label: 'Austria' }, { label: 'Australia' }, { label: 'Bangladesh' },
  { label: 'Belgium' }, { label: 'Bulgaria' }, { label: 'Bahrain' }, { label: 'Bermuda' }, { label: 'Brazil' }, { label: 'Bahamas' }, { label: 'Bhutan' },
  { label: 'Canada' }, { label: 'Central African Republic' }, { label: 'Switzerland' }, { label: 'Chile' }, { label: 'Cameroon' }, { label: 'China' },
  { label: 'Colombia' }, { label: 'Germany' },
  { label: 'Denmark' }, { label: 'Algeria' },
  { label: 'Egypt' }, { label: 'Spain' }, { label: 'Ethiopia' },
  { label: 'Finland' }, { label: 'Fiji' },
  { label: 'France' }, { label: 'United Kingdom' },
  { label: 'Georgia' }, { label: 'Greece' },
  { label: 'Guyana' }, { label: 'Hong Kong' },
  { label: 'Hungary' }, { label: 'Indonesia' },
  { label: 'Ireland' }, { label: 'Israel' },
  { label: 'Iraq' }, { label: 'Iran, Islamic Republic of' },
  { label: 'Iceland' }, { label: 'Italy' },
  { label: 'Japan' }, { label: 'Kenya' }, { label: 'Cambodia' },
  { label: "Korea, Democratic People's Republic of" }, { label: 'Korea, Republic of' }, { label: 'Kuwait' },
  { label: 'Lebanon' }, { label: 'Sri Lanka' }, { label: 'Luxembourg' },
  { label: 'Morocco' }, { label: 'Madagascar' },
  { label: 'Mali' }, { label: 'Myanmar' },
  { label: 'Mongolia' }, { label: 'Maldives' },
  { label: 'Mexico' }, { label: 'Malaysia' },
  { label: 'Netherlands' }, { label: 'Norway' },
  { label: 'Nepal' }, { label: 'New Zealand' },
  { label: 'Oman' }, { label: 'Panama' },
  { label: 'Peru' }, { label: 'Philippines' },
  { label: 'Pakistan' }, { label: 'Poland' },
  { label: 'Portugal' }, { label: 'Qatar' },
  { label: 'Russian' },
  { label: 'Saudi Arabia' }, { label: 'Sweden' },
  { label: 'Singapore' }, { label: 'Swaziland' },
  { label: 'Thailand' }, { label: 'Turkey' },
  { label: 'Taiwan' }, { label: 'Ukraine' },
  { label: 'Uganda' }, { label: 'United States' },
  { label: 'Venezuela' }, { label: 'Vietnam' },
  { label: 'South Africa' },
  { code: 'ZW', label: 'Zimbabwe', phone: '263' },
];

// number format 
const NumericFormatAdapter = React.forwardRef(
  function NumericFormatAdapter(props, ref) {
    const { onChange, ...other } = props;

    return (
      <NumericFormat
        {...other}
        getInputRef={ref}
        onValueChange={(values) => {
          onChange({
            target: {
              name: props.name,
              value: values.value,
            },
          });
        }}
        thousandSeparator
        valueIsNumericString
      />
    );
  },
);

NumericFormatAdapter.propTypes = {
  name: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};






const addProducts = ({ }) => {


  const [userData2, setUserData2] = useState([])
  const [search, setSearch] = useState('')
  const router = useRouter()
  const [image1, setImage1] = useState('')
  const [image2, setImage2] = useState('')
  const [image3, setImage3] = useState('')
  const [image4, setImage4] = useState('')
  const [btnDisabled, setBtnDisabled] = useState(true)




  // useEffect for fetch all users data
  // useEffect(() => {

  //     // fetch data 
  //     const data = async () => {
  //         await axios.post(`${process.env.NEXT_PUBLIC_HOST}/api/Protected/getAllUsers`, {
  //             data: localStorage.getItem('token')
  //         }).then((response) => {
  //             setUserData(response.data.users.reverse())
  //             setUserData2(response.data.users)
  //             setUsersCount(response.data.users.length)
  //         }).catch((error) => {
  //             console.log(error);
  //         });
  //     }

  //     // verify admin 
  //     const verifyAdmin = async () => {
  //         await axios.post(`${process.env.NEXT_PUBLIC_HOST}/api/Protected/adminVerify`, {
  //             data: localStorage.getItem('token')
  //         }).then((response) => {
  //             if (response.data.success == true) {
  //                 return
  //             }
  //             else {
  //                 router.push(`${process.env.NEXT_PUBLIC_HOST}`)
  //             }
  //         }).catch((error) => {
  //             console.log(error);
  //         });
  //     }

  //     if (localStorage.getItem('token')) {
  //         verifyAdmin()
  //         data()
  //     }
  //     else {
  //         router.push(process.env.NEXT_PUBLIC_HOST)
  //     }

  // }, [router.query])


  // handle search 
  // useEffect(() => {

  //     let searchData = userData2.filter((data) => {
  //         return (data.name == undefined ? null : data.name.toLowerCase().includes(search.toLowerCase()))
  //     })

  //     if (searchData.length == 0) {
  //         searchData = userData2.filter((data) => {
  //             return data.mobile.startsWith(search)
  //         })
  //     }

  //     if (search == '') {
  //         setUserData(userData2)
  //         setUsersCount(userData2.length)
  //         return
  //     }

  //     setUserData(searchData)
  //     setUsersCount(searchData.length)

  // }, [search])



  const [loading, setLoading] = useState(false);




  const handleImage = (e, index) => {
    console.log(index)

    if (index == 0) {
      const reader = new FileReader();
      reader.onloadend = () => {

        setImage1(reader.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    } else if (index == 1) {
      const reader = new FileReader();
      reader.onloadend = () => {

        setImage2(reader.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    } else if (index == 2) {
      const reader = new FileReader();
      reader.onloadend = () => {

        setImage3(reader.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    } else {
      const reader = new FileReader();
      reader.onloadend = () => {

        setImage4(reader.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  }






  return (
    <section className={styles.container}>
      <div style={{ display: 'flex', flexDirection: 'column', rowGap: '10px' }}>
        {/* page header  */}
        <div className={styles.addProductHeader}>
          <Breadcrumbs sx={{ fontSize: '14px' }} aria-label="breadcrumb">
            <Link underline="hover" color="inherit" href={`${process.env.NEXT_PUBLIC_PARTNERS}/manageProduct/products`}>
              Products
            </Link>
            <Typography sx={{ color: 'text.primary', fontSize: '14px' }}>Add Products</Typography>
          </Breadcrumbs>

          <h1>Add Product</h1>
        </div>

        {/* search product  */}
        <div style={{ rowGap: '25px' }} className={styles.addProductHeader}>
          <h3>Search</h3>
          <FormControl id="free-solo-2-demo">
            <FormLabel sx={{ color: '#78909c' }}>Search for products</FormLabel>
            <Autocomplete
              placeholder="Search Product here..."
              size='lg'
              type="Search Product"
              popupIcon={false}
              disableClearable
              options={[]}
            />
          </FormControl>
          <Typography sx={{ color: '#78909c' }}>* If product not found on search then add product manually with all acurate details.</Typography>
        </div>

        {/* basic info  */}
        <div style={{ rowGap: '25px' }} className={styles.addProductHeader}>
          <h3>Basic Information</h3>

          {/* product name  */}
          <FormControl>
            <FormLabel sx={{ color: '#78909c' }}>Product Name</FormLabel>
            <Input size='lg' placeholder="Enter Product Name..." required />
          </FormControl>

          {/* product brand  */}
          <FormControl>
            <FormLabel sx={{ color: '#78909c' }}>Product Brand</FormLabel>
            <Input size='lg' placeholder="Enter Product Brand..." />
          </FormControl>

          {/* description  */}
          <FormControl>
            <FormLabel sx={{ color: '#78909c' }}>Product Description</FormLabel>
            <Textarea placeholder="Enter Product Description..." minRows={6} maxRows={6} />
          </FormControl>
        </div>

        {/* category  */}
        <div style={{ rowGap: '25px' }} className={styles.addProductHeader}>
          <h3>Product Categories</h3>
          {/* base category */}
          <Autocomplete
            disablePortal
            placeholder='Base Category'
            size='lg'
            options={[]}
            renderInput={(params) => <TextField {...params} label="Base Category" />}
          />
          {/* category */}
          <Autocomplete
            size='lg'
            placeholder='Category'
            disablePortal
            options={[]}
            renderInput={(params) => <TextField {...params} label="Category" />}
          />
        </div>

        {/* size  */}
        <div style={{ rowGap: '25px' }} className={styles.addProductHeader}>
          <h3>Product Weight</h3>
          <Input
            placeholder="Size"
            size='lg'
            slotProps={{
              input: {
                component: NumericFormatAdapter,
              },
            }}
            endDecorator={
              <React.Fragment>
                <Divider orientation="vertical" />
                <Select
                  variant="plain"
                  defaultValue='select'
                  // value={currency}
                  // onChange={(_, value) => setCurrency(value)}
                  slotProps={{
                    listbox: {
                      variant: 'outlined',
                    },
                  }}
                  sx={{ '&:hover': { bgcolor: 'transparent' } }}>
                  <Option value="select">Select Size</Option>
                  <Option value="kg">kg</Option>
                  <Option value="gm">gm</Option>
                  <Option value="l" >l</Option>
                  <Option value="ml">ml</Option>
                  <Option value="pcs">pcs</Option>
                  <Option value="pack">pack</Option>
                </Select>
              </React.Fragment>
            } />

          {/* if another size exist */}
          <FormControl>
            <FormLabel><Typography sx={{ color: '#78909c' }}>If multiple size available then use size2.</Typography></FormLabel>
            <Input
              placeholder="Size 2"
              size='lg'
              slotProps={{
                input: {
                  component: NumericFormatAdapter,
                },
              }}
              endDecorator={
                <React.Fragment>
                  <Divider orientation="vertical" />
                  <Select
                    variant="plain"
                    defaultValue='select'
                    // value={currency}
                    // onChange={(_, value) => setCurrency(value)}
                    slotProps={{
                      listbox: {
                        variant: 'outlined',
                      },
                    }}
                    sx={{ '&:hover': { bgcolor: 'transparent' } }}>
                    <Option value="select">Select Size</Option>
                    <Option value="kg">kg</Option>
                    <Option value="gm">gm</Option>
                    <Option value="l" >l</Option>
                    <Option value="ml">ml</Option>
                    <Option value="pcs">pcs</Option>
                    <Option value="pack">pack</Option>
                  </Select>
                </React.Fragment>
              } />
          </FormControl>
        </div>

        {/* image  */}
        <div style={{ rowGap: '25px' }} className={styles.addProductHeader}>
          <h3>Product Image</h3>

          <Grid container spacing={2}>
            {/* img 1  */}
            <Grid size={6}>
              <Box>
                <Paper
                  variant="outlined"
                  style={{
                    border: '2px dashed #aaa',
                    padding: 20,
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: '#fafafa',
                    position: 'relative',
                  }}
                >
                  {image1 == '' && <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="raised-button-file1"
                    multiple
                    type="file"
                    onChange={(e) => { handleImage(e, 0) }}
                  />}
                  {image1 == '' && <label htmlFor="raised-button-file1">
                    <Box display="flex" flexDirection="column" alignItems="center">
                      <IconButton color="primary" aria-label="upload picture" component="span">
                        <CloudUploadIcon style={{ fontSize: 60 }} />
                      </IconButton>
                      <Typography>Click to select files</Typography>
                    </Box>
                  </label>}
                  {loading && (
                    <CircularProgress
                      size={24}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        marginTop: '-12px',
                        marginLeft: '-12px',
                      }}
                    />
                  )}
                  {image1 != '' && <div><img style={{ width: '65%', height: '200px' }} src={image1} alt="img" /><div style={{ color: '#607d8b', fontSize: '14px', fontFamily: 'var(--third-font)' }} onClick={(e) => { setImage1('') }}>Remove</div></div>}
                </Paper>
              </Box>
            </Grid>
            {/* img 2  */}
            <Grid size={6}>
              <Box>
                <Paper
                  variant="outlined"
                  style={{
                    border: '2px dashed #aaa',
                    padding: 20,
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: '#fafafa',
                    position: 'relative',
                  }}
                >
                  {image2 == '' && <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="raised-button-file2"
                    multiple
                    type="file"
                    onChange={(e) => { handleImage(e, 1) }}
                  />}
                  {image2 == '' && <label htmlFor="raised-button-file2">
                    <Box display="flex" flexDirection="column" alignItems="center">
                      <IconButton color="primary" aria-label="upload picture" component="span">
                        <CloudUploadIcon style={{ fontSize: 60 }} />
                      </IconButton>
                      <Typography>Click to select files</Typography>
                    </Box>
                  </label>}
                  {loading && (
                    <CircularProgress
                      size={24}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        marginTop: '-12px',
                        marginLeft: '-12px',
                      }}
                    />
                  )}
                  {/* image  */}
                  {image2 != '' && <div><img style={{ width: '65%', height: '200px' }} src={image2} alt="img" /><div style={{ color: '#607d8b', fontSize: '14px', fontFamily: 'var(--third-font)' }} onClick={(e) => { setImage2('') }}>Remove</div></div>}
                </Paper>
              </Box>
            </Grid>
            {/* img 3  */}
            <Grid size={6}>
              <Box>
                <Paper
                  variant="outlined"
                  style={{
                    border: '2px dashed #aaa',
                    padding: 20,
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: '#fafafa',
                    position: 'relative',
                  }}
                >
                  {image3 == '' && <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="raised-button-file3"
                    multiple
                    type="file"
                    onChange={(e) => { handleImage(e, 2) }}
                  />}
                  {image3 == '' && <label htmlFor="raised-button-file3">
                    <Box display="flex" flexDirection="column" alignItems="center">
                      <IconButton color="primary" aria-label="upload picture" component="span">
                        <CloudUploadIcon style={{ fontSize: 60 }} />
                      </IconButton>
                      <Typography>Click to select files</Typography>
                    </Box>
                  </label>}
                  {loading && (
                    <CircularProgress
                      size={24}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        marginTop: '-12px',
                        marginLeft: '-12px',
                      }}
                    />
                  )}
                  {/* image */}
                  {image3 != '' && <div><img style={{ width: '65%', height: '200px' }} src={image3} alt="img" /><div style={{ color: '#607d8b', fontSize: '14px', fontFamily: 'var(--third-font)' }} onClick={(e) => { setImage3('') }}>Remove</div></div>}
                </Paper>
              </Box>
            </Grid>
            {/* img 4 */}
            <Grid size={6}>
              <Box>
                <Paper
                  variant="outlined"
                  style={{
                    border: '2px dashed #aaa',
                    padding: 20,
                    textAlign: 'center',
                    cursor: 'pointer',
                    background: '#fafafa',
                    position: 'relative',
                  }}
                >
                  {image4 == '' && <input
                    accept="image/*"
                    style={{ display: 'none' }}
                    id="raised-button-file4"
                    multiple
                    type="file"
                    onChange={(e) => { handleImage(e, 3) }}
                  />}
                  {image4 == '' && <label htmlFor="raised-button-file4">
                    <Box display="flex" flexDirection="column" alignItems="center">
                      <IconButton color="primary" aria-label="upload picture" component="span">
                        <CloudUploadIcon style={{ fontSize: 60 }} />
                      </IconButton>
                      <Typography>Click to select files</Typography>
                    </Box>
                  </label>}
                  {loading && (
                    <CircularProgress
                      size={24}
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        marginTop: '-12px',
                        marginLeft: '-12px',
                      }}
                    />
                  )}
                  {/* image  */}
                  {image4 != '' && <div><img style={{ width: '65%', height: '200px' }} src={image4} alt="img" /><div style={{ color: '#607d8b', fontSize: '14px', fontFamily: 'var(--third-font)' }} onClick={(e) => { setImage4('') }}>Remove</div></div>}
                </Paper>
              </Box>
            </Grid>
          </Grid>
          <Typography sx={{ color: '#78909c' }}>* You need add at least 2 images.</Typography>
        </div>

        {/* price  */}
        <div style={{ rowGap: '25px' }} className={styles.addProductHeader}>
          <h3>Product Price</h3>

          <FormControl>
            <Input
              size='lg'
              placeholder="Price"
              startDecorator={'₹'}
              slotProps={{
                input: {
                  component: NumericFormatAdapter,
                },
              }}
            />
          </FormControl>
          {/* price 2 */}
          <FormControl>
            <FormLabel><Typography sx={{ color: '#78909c' }}>If size 2 available and multiple size available.</Typography></FormLabel>
            <Input
              size='lg'
              placeholder="Price 2"
              startDecorator={'₹'}
              slotProps={{
                input: {
                  component: NumericFormatAdapter,
                },
              }}
            />
          </FormControl>

        </div>

        {/* manufacturing detils  */}
        <div style={{ rowGap: '25px' }} className={styles.addProductHeader}>
          <h3>Manufacturing Details</h3>
          <Grid container spacing={4}>
            {/* origin country  */}
            <Grid size={6}>
              <FormControl>
                <FormLabel sx={{ color: '#78909c' }}>Origin Country</FormLabel>
                <Autocomplete
                  size='lg'
                  placeholder="Choose a country"
                  slotProps={{
                    input: {
                      autoComplete: 'new-password', // disable autocomplete and autofill
                    },
                  }}
                  options={countries}
                  autoHighlight
                  getOptionLabel={(option) => option.label}
                  renderOption={(props, option) => (
                    <AutocompleteOption {...props}>
                      <ListItemContent sx={{ fontSize: 'sm' }}>
                        {option.label}
                      </ListItemContent>
                    </AutocompleteOption>
                  )}
                />
              </FormControl>
            </Grid>

            {/* product life  */}
            <Grid size={6}>
              <FormControl>
                <FormLabel sx={{ color: '#78909c' }}>Product Life</FormLabel>
                <Input
                  // value={value}
                  // onChange={(event) => setValue(event.target.value)}
                  startDecorator={'Days'}
                  size='lg'
                  placeholder="Product Life"
                  slotProps={{
                    input: {
                      component: NumericFormatAdapter,
                    },
                  }}
                />
              </FormControl>
            </Grid>
          </Grid>

          {/* manufacturer name  */}
          <FormControl>
            <FormLabel sx={{ color: '#78909c' }}>Manufacturer Name</FormLabel>
            <Input
              // value={value}
              // onChange={(event) => setValue(event.target.value)}
              size='lg'
              placeholder="Manufacturer Name"
            />
          </FormControl>





        </div>

        {/* button  */}
        <div style={{ rowGap: '25px' }} className={styles.addProductHeader}>
           <Button disabled={btnDisabled} variant="contained">Contained</Button>
        </div>




      </div>
    </section >
  )
}


export default addProducts;