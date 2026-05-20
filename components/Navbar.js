import React, { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from '@/styles/navbar.module.css'
import { toast } from 'react-toastify'
import { useRouter } from 'next/router'
import Radar from 'radar-sdk-js';
import 'radar-sdk-js/dist/radar.css';
import OtpContainer from './OtpContainer'
import axios from 'axios'
import AddressForm from './AddressForm'

// components 
import FmdGoodOutlinedIcon from '@mui/icons-material/FmdGoodOutlined';
import Person2OutlinedIcon from '@mui/icons-material/Person2Outlined';
import PersonIcon from '@mui/icons-material/Person';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import NavigationIcon from '@mui/icons-material/Navigation';
import PlaceIcon from '@mui/icons-material/Place';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import Popover from '@mui/material/Popover';
import DeliveryDiningOutlinedIcon from '@mui/icons-material/DeliveryDiningOutlined';
import FormControl from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Dialog from '@mui/material/Dialog';
import Slide from '@mui/material/Slide';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import IconButton from '@mui/material/IconButton';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import TextField from '@mui/material/TextField';
import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';


const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});


// sidebar 
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import CloseIcon from '@mui/icons-material/Close';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';

// cart badge 
const StyledBadge = styled(Badge)(({ theme }) => ({
    '& .MuiBadge-badge': {
        right: -3,
        top: 13,
        border: `2px solid ${theme.palette.background.paper}`,
        padding: '0 4px',
    },
}));


const Navbar = ({ productsSearch, prodCount, logout, cart, addToCart, removeFromCart, subTotal, clearCart, badgeShow, DeliveryCharge }) => {

    const [active1, setActive1] = useState(false)
    const [active2, setActive2] = useState(false)
    const [active3, setActive3] = useState(false)
    const [active4, setActive4] = useState(false)
    const [sidebar, setSidebar] = useState(false)
    const [search, setSearch] = useState('')
    const [locationSearch, setLocationSearch] = useState('')
    const [locSearchbarValue, setLocSearchbarValue] = useState(0)
    const [searchLocation, setSearchLocation] = useState([])
    const [customTipInput, setCustomTipInput] = useState(false)
    const [tipAmount, setTipAmount] = useState(0)
    const [customTip, setCustomTip] = useState(0)
    const [tip1, setTip1] = useState(false)
    const [tip2, setTip2] = useState(false)
    const [tip3, setTip3] = useState(false)
    const [anchorEl, setAnchorEl] = useState(null);
    const [anchorEl1, setAnchorEl1] = useState(null);
    const [anchorEl2, setAnchorEl2] = useState(null);
    const [anchorEl3, setAnchorEl3] = useState(null);
    const [openLogin, setOpenLogin] = useState(false);
    const [openAddressForm, setOpenAddressForm] = useState(false);
    const [phone, setPhone] = useState('')
    const [btnDisable, setBtnDisable] = useState(true)
    const [btnDisable2, setBtnDisable2] = useState(true)
    const [otpWindow, setOtpWindow] = useState(false)
    const [otp, setOtp] = useState('')
    const [enterOtp, setEnterOtp] = useState('')
    const [name, setName] = useState('')
    const [userNameWindow, setUserNameWindow] = useState(false)
    const [loginSuccessWindow, setLoginSuccessWindow] = useState(false)
    const [timer, setTimer] = useState('')
    const [resendOtp, setResendOtp] = useState(false)
    const [interval1, setInterval1] = useState(0)
    const [invalidOtpMsg, setInvalidOtpMsg] = useState(false)
    const [userActive, setUserActive] = useState(false)
    const [adminPasswordWindow, setAdminPasswordWindow] = useState(false)
    const [showPassword, setShowPassword] = useState(false);
    const [adminPassword, setAdminPassword] = useState('')
    const [handlingCharge, setHandlingCharge] = useState(3)
    const [grandTotal, setGrandTotal] = useState()
    const [addressWindow, setAddressWindow] = useState(false)
    const [savedAddress, setSavedAddress] = useState([])




    // for bottom nav 
    const [img, setImg] = useState('/home.png')
    const [img2, setImg2] = useState('/order.png')
    const [img3, setImg3] = useState('/whitecart.png')
    const [img4, setImg4] = useState('/user2.png')

    const searchBar = useRef(0)
    const locationSearchbar = useRef(0)
    const deadDisplay = useRef(0)

    const router = useRouter()

    // for popover 
    const open = Boolean(anchorEl);
    const open2 = Boolean(anchorEl1)
    const id = open ? 'simple-popover' : undefined;


    const handleClick = (e) => {
        setAnchorEl(e.currentTarget);
    };

    const handleClick2 = (e) => {
        setAnchorEl1(e.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleClose2 = () => {
        setAnchorEl1(null);
    };

    // delivery partner tip add 
    const addTip = (amount) => {
        setTipAmount(amount)
        if (amount == 10) {
            setTip1(true)
            setTip2(false)
            setTip3(false)
        } else if (amount == 20) {
            setTip1(false)
            setTip2(true)
            setTip3(false)
        } else if (amount == 35) {
            setTip1(false)
            setTip2(false)
            setTip3(true)
        }
        return
    }


    // sidebar 
    const toggleDrawer = () => {
        setSidebar(true)
    };

    // open and close location bar 
    const locationBar = () => {

        if (deadDisplay.current.style.display == 'block') {
            deadDisplay.current.style.display = 'none'
            setLocSearchbarValue(0)
            locationSearchbar.current.value = ''
            setLocationSearch('')
        } else {
            deadDisplay.current.style.display = 'block'
        }
        return
    }


    // open user profile 
    const open3 = Boolean(anchorEl2);
    const handleClick3 = (event) => {
        setAnchorEl2(event.currentTarget);
    };
    const handleClose3 = () => {
        setAnchorEl2(null);
    };

    // open category dropdown 
    const open4 = Boolean(anchorEl3);

    const handleClick4 = (event) => {
        setAnchorEl3(event.currentTarget);
    };
    const handleClose4 = () => {
        setAnchorEl3(null);
    };

    // useeffect 1
    useEffect(() => {

        searchBar.current.value = ''
        setSearch('')

        if (router.pathname == '/') {
            setActive1(true)
            setActive2(false)
            setActive3(false)
            setActive4(false)
            setImg('/homeF.png')
            setImg4('/user2.png')
            setImg2('/order.png')
        }
        else if (router.pathname == '/aboutUs') {
            setActive2(true)
            setActive1(false)
            setActive3(false)
            setActive4(false)
            setImg('/home.png')
            setImg4('/user2.png')
            setImg2('/order.png')
        }
        else if (router.pathname == '/orders' || router.pathname == '/order') {
            setActive3(true)
            setActive2(false)
            setActive1(false)
            setActive4(false)
            setImg('/home.png')
            setImg4('/user2.png')
            setImg2('/orderf.png')
        }
        else if (router.pathname == '/contactUs') {
            setActive4(true)
            setActive2(false)
            setActive3(false)
            setActive1(false)
            setImg('/home.png')
            setImg4('/user2.png')
            setImg2('/order.png')
        }
        else if (router.pathname == '/myAccount' || router.pathname == '/login') {
            setImg4('/userf.png')
            setActive4(false)
            setActive2(false)
            setActive3(false)
            setActive1(false)
            setImg('/home.png')
            setImg2('/order.png')
        }
        else {
            setActive4(false)
            setActive2(false)
            setActive3(false)
            setActive1(false)
            setImg('/home.png')
            setImg4('/user2.png')
            setImg2('/order.png')
        }

        closeLoginWindow()


        // verify user logged in 
        if (localStorage.getItem('token')) {
            setUserActive(true)
        } else {
            setUserActive(false)
        }

        // radar api initialize 
        Radar.initialize('prj_test_pk_ef386b49df9485deaf2af0f98ae60023543d8d11', {
            /* custom options here */
        });

    }, [router.query])

    // useeffect 2 for phone number length
    useEffect(() => {
        if (phone.length == 10) {
            setBtnDisable(false)
        } else {
            setBtnDisable(true)
        }
    }, [phone])

    // useeffect 3 for set otp
    useEffect(() => {
        if (enterOtp.length == 4) {
            if (otp == enterOtp) {
                login()
            } else {
                setInvalidOtpMsg(true)
            }
        } else {
            setInvalidOtpMsg(false)
        }
    }, [enterOtp])

    // useeffect 4 for otp show 
    useEffect(() => {
        console.log(otp)
    }, [otp])

    // useeffect 5 button disabled
    useEffect(() => {
        if (name != '') {
            setBtnDisable2(false)
        } else {
            setBtnDisable2(true)
        }
    }, [name])

    // useeffect 5 for grand total  
    useEffect(() => {
        setGrandTotal(subTotal + handlingCharge + DeliveryCharge + tipAmount)
    }, [subTotal, tipAmount])

    // useeffect 6 for fetch saved address 
    useEffect(() => {

        const fetchSavedAddress = async()=>{
            try {
                await axios.get(`${process.env.NEXT_PUBLIC_HOST}/api/Public/userAddress`).then((response)=>{
                    setSavedAddress(response.data)
                })
            } catch (error) {
                
            }
        }

        fetchSavedAddress()
    }, [addressWindow])

    useEffect(() => {
      console.log(savedAddress)
    }, [savedAddress])
    
    




    // login function 
    const login = async () => {

        let response

        if (name != '') {
            let a = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/Public/manageUser`, {
                method: "POST", // or 'PUT'
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, phone })
            });

            response = await a.json()
        } else {
            // fetch login api 
            let a = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/Public/manageUser`, {
                method: "POST", // or 'PUT'
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ phone, otp, enterOtp })
            });
            response = await a.json()
        }

        if (response.success == true) {
            if (response.userType == 'admin') {
                setAdminPasswordWindow(true)
                setOtpWindow(false)
                handleClose3()

            } else if (response.userType == 'user') {

                if (response.message == 'new user') {
                    setOtpWindow(false)
                    setUserNameWindow(true)

                } else {
                    localStorage.setItem('token', response.token)
                    setUserActive(true)
                    handleClose3()
                    setOtpWindow(false)
                    setUserNameWindow(false)
                    setLoginSuccessWindow(true)
                    setName('')
                    setTimeout(() => {
                        closeLoginWindow()
                        router.push(process.env.NEXT_PUBLIC_HOST)
                    }, 1200);
                }
            }
        }
    }

    // for admin verify 
    const adminLogin = async (e) => {
        e.preventDefault()

        let a = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/Protected/adminVerify`, {
            method: "POST", // or 'PUT' 
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ adminPassword })
        });

        let response = await a.json()

        if (response.success == true) {
            localStorage.setItem('token', response.token)
            router.push(process.env.NEXT_PUBLIC_ADMIN_HOST)
        } else {

        }
    }

    // for show password 
    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
        setUserActive(true)
    };


    // on location search 
    const getLocation = (e) => {
        setLocationSearch(e.target.value)
        setLocSearchbarValue(locationSearchbar.current.value.length)

        // fetch location 
        if (locationSearchbar.current.value.length >= 3) {
            let location = locationSearchbar.current.value

            Radar.autocomplete({
                query: location,
                near: {
                    latitude: 40.783826,
                    longitude: -73.975363
                },
                limit: 8
            }).then((result) => {
                const { addresses } = result;
                // console.log(addresses)
                setSearchLocation(addresses)

            }).catch((err) => {
                console.log(err)
            });

        }
    }


    // on search 
    const handleChange = async (e) => {
        e.preventDefault()
        if (e.target.name == 'search') {
            setSearch(e.target.value)

            // fetch api 
            let a = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/Public/searchProduct`, {
                method: "POST", // or 'PUT'
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ search1: searchBar.current.value })
            });

            let res = await a.json()
            productsSearch(res.products ? res.products : [], searchBar.current.value)
        }
    }


    // handle search 
    const handleSearch = async (e) => {
        e.preventDefault()
        // fetch api 
        let a = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/Public/searchProduct`, {
            method: "POST", // or 'PUT'
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ search2: searchBar.current.value })
        });

        let res = await a.json()

        if (localStorage.getItem('search')) {
            let hist = []
            let hist2 = []
            hist = JSON.parse(localStorage.search)
            hist = hist.toString()
            hist = hist.split(',')

            if (hist.length >= 5) {
                hist.pop()
            }


            if (hist.length <= 1) {
                hist.unshift(search)
                localStorage.search = JSON.stringify(hist)
            } else if (hist.length > 1) {
                hist.map((val) => { hist2.push(val) })
                setTimeout(() => {
                    hist2.unshift(search)
                    localStorage.search = JSON.stringify(hist2)
                }, 1000);

            }

        } else {
            setTimeout(() => {
                localStorage.search = JSON.stringify(search)
            }, 1000);
        }


        // router.push(`/Products/${searchBar.current.value}`)
        return
    }

    // go to product search page 
    const productSearchPage = (e) => {
        e.preventDefault()

        if (!router.pathname.includes('/search')) {
            router.push(`/search`)
        }

        return
    }

    // for open login window 
    const openLoginWindow = () => {
        setOpenLogin(true);

        return
    }

    // for close login window 
    const closeLoginWindow = () => {
        if (userNameWindow == true) {
            return
        }
        setPhone('')
        setLoginSuccessWindow(false)
        setOtpWindow(false)
        setOpenLogin(false)
        setAdminPasswordWindow(false)
        setInterval1(clearInterval)
        setTimer('00:30')
        setInvalidOtpMsg(false)

        return
    };

    // open address format window 
    const openAdressFormWindow = (e) => {
        setOpenAddressForm(true)
    }

    // close address format window
    const closeAddressFormatWindow = (e) => {
        setOpenAddressForm(false)
    }


    // set phone number 
    const setPhoneNumber = (e) => {
        let pattern = /^[0-9]*$/
        if (pattern.test(e.target.value)) {
            setPhone(e.target.value)
        }
    }

    // otp generator 
    const otpGenerator = async (e) => {
        e.preventDefault()
        // otp generate 
        let otp = ''
        for (let i = 0; i < 4; i++) {
            otp = otp + Math.floor(Math.random() * 10)
        }
        setOtp(otp)

        let a = await fetch(`${process.env.NEXT_PUBLIC_HOST}/api/Protected/otpSend`, {
            method: "POST", // or 'PUT'
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ otp })
        });

        let response = await a.json()

        setOtpWindow(true)
        countdown()
    }

    // otp countdown 
    const countdown = () => {
        setResendOtp(false)
        let i = 30
        setInterval1(setInterval(() => {
            setTimer(`00:${i < 10 ? '0' + i : i}`)
            i -= 1
            if (i < 0) {
                setInterval1(clearInterval)
                setResendOtp(true)
            }
        }, 1000))
    }

    // checkout function 
    const proceed = () => {

        if (localStorage.getItem('token')) {
            localStorage.setItem('total', grandTotal)
            if (localStorage.getItem('address')) {
                setSidebar(false)
                router.push('/checkout')
            }else{
                setAddressWindow(true)
            }

        } else {
            setSidebar(false)
            openLoginWindow()
        }
    }


    return (
        <>
            {/* Navbar-1 */}
            <nav id={styles.navbar1}>
                {/* company name  */}
                <div className={styles.logo}>
                    <Link href={'/'}><h1>Localift</h1></Link>
                </div>

                {/* location  */}
                <div className={styles.location}>
                    <div onClick={locationBar} className={styles.locationConatiner}>
                        <div className={styles.locationIcon}>
                            <FmdGoodOutlinedIcon sx={{ fontSize: 30 }} />
                        </div>
                        {/* address  */}
                        <div className={styles.address}>
                            <span>Deliver to:</span>
                            <span>Lorem ipsum dolo Lorem, </span>
                        </div>
                    </div>

                    {/* location bar  */}
                    <div ref={deadDisplay} className={styles.deadDisplay}>
                        <div onClick={locationBar} className={styles.deadDisplayContainer}></div>

                        {/* location detail container  */}
                        <div className={styles.locationDetailContainer}>
                            {/* heading  */}
                            <div className={styles.locationHeading}><h4>Your Location</h4></div>

                            {/* location search  */}
                            <div className={styles.locationSearchConatiner}>
                                {/* serach bar  */}
                                <div className={styles.locationSearchbar}>
                                    <input ref={locationSearchbar} type="text" name="locationSearch" onChange={getLocation} value={locationSearch} placeholder="Search a new address" spellCheck="false" autoComplete='off' />
                                </div>

                                {/* saved location and gps  */}
                                {locSearchbarValue < 3 && <div className={styles.myLocationContainer}>
                                    {/* gps location  */}
                                    <div className={styles.gpsLocationContainer}>
                                        <span className={styles.gpsIcon}><NavigationIcon sx={{ fontSize: 23 }} /></span>
                                        <div className={styles.gpsLocation}>
                                            <h3>Current Location</h3>
                                            <button className={styles.gpsButton}>Using GPS</button>
                                        </div>
                                    </div>

                                    {/* saved address  */}
                                    <div className={styles.savedAddressContainer}>
                                        <div className={styles.savedLocationContainer}>
                                            <h3>Saved Location</h3>
                                            <div className={styles.savedAddress}>
                                                <span className={styles.addressIcon}><PlaceIcon sx={{ fontSize: 23 }} /></span>
                                                <div className={styles.addressContainer}>
                                                    {/* label  */}
                                                    <div className={styles.addressLabel}>Home</div>
                                                    {/* address  */}
                                                    <div className={styles.userAddress}>Prasad public Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.</div>
                                                    {/* delete option  */}
                                                    <div className={styles.deleteAddress}>
                                                        <button className={styles.deleteBtn}><DeleteForeverOutlinedIcon sx={{ fontSize: 16, color: 'red' }} /></button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className={styles.savedAddress}>
                                                <span className={styles.addressIcon}><PlaceIcon sx={{ fontSize: 23 }} /></span>
                                                <div className={styles.addressContainer}>
                                                    {/* label  */}
                                                    <div className={styles.addressLabel}>Home</div>
                                                    {/* address  */}
                                                    <div className={styles.userAddress}>Prasad public Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.</div>
                                                    {/* delete option  */}
                                                    <div className={styles.deleteAddress}>
                                                        <button className={styles.deleteBtn}><DeleteForeverOutlinedIcon sx={{ fontSize: 16, color: 'red' }} /></button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className={styles.savedAddress}>
                                                <span className={styles.addressIcon}><PlaceIcon sx={{ fontSize: 23 }} /></span>
                                                <div className={styles.addressContainer}>
                                                    {/* label  */}
                                                    <div className={styles.addressLabel}>Home</div>
                                                    {/* address  */}
                                                    <div className={styles.userAddress}>Prasad public Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit.</div>
                                                    {/* delete option  */}
                                                    <div className={styles.deleteAddress}>
                                                        <button className={styles.deleteBtn}><DeleteForeverOutlinedIcon sx={{ fontSize: 16, color: 'red' }} /></button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>}

                                {/* location on search */}
                                {locSearchbarValue >= 3 && <div className={styles.searchlocationContainer}>
                                    {searchLocation.map((loc) => {
                                        return <div className={styles.searchLocation}>
                                            <div className={styles.locationName}>
                                                {loc.addressLabel}
                                            </div>
                                            {/* if search city  */}
                                            {loc.addressLabel == loc.county && <div className={styles.locationDetail}>{`${loc.addressLabel}, ${loc.state}, ${loc.country}`}</div>}

                                            {/* if search area in city  */}
                                            {loc.addressLabel !== loc.county && <div className={styles.locationDetail}>{`${loc.addressLabel}, ${loc.county}, ${loc.state}, ${loc.country}`}</div>}
                                        </div>
                                    })}
                                </div>}
                            </div>
                        </div>
                    </div>
                </div>

                {/* search box  */}
                <div className={styles.searchContainer}>
                    <form className={styles.searchBar}>
                        <div onClick={productSearchPage} className={styles.searchbar}>
                            <input ref={searchBar} type="text" name="search" onChange={handleChange} id={styles.search1} value={search} placeholder="Search..." spellCheck="false" autoComplete='off' />
                            <button onClick={handleSearch} type='submit'><SearchOutlinedIcon sx={{ fontSize: 25 }} /></button>
                        </div>
                    </form>
                </div>

                {/* <!-- login panel --> */}
                <div className={styles.login}>
                    {/* for logout user  */}
                    {userActive == false && <div onClick={openLoginWindow} className={styles.userLogin}>
                        <Person2OutlinedIcon sx={{ fontSize: 30 }} />
                        <div className={styles.loginName}>Signin</div>
                    </div>}

                    {/* login window  */}
                    <Dialog
                        open={openLogin}
                        TransitionComponent={Transition}
                        keepMounted
                        onClose={closeLoginWindow}
                        aria-describedby="alert-dialog-slide-description"
                    >
                        {/* mobile number window */}
                        {userNameWindow == false && adminPasswordWindow == false && otpWindow == false && loginSuccessWindow == false && <div className={styles.loginWindowContainer}>
                            {/* back button  */}
                            <div className={styles.backButton}><NavigateBeforeIcon onClick={closeLoginWindow} className={styles.backIcon} sx={{ fontSize: 25 }} /></div>
                            {/* logo  */}
                            <div className={styles.websiteLogo}>LocaLift</div>

                            {/* login text  */}
                            <div className={styles.loginText}>
                                <span>Login or Sign up</span>
                            </div>
                            {/* number  */}
                            <form action="">
                                <div className={styles.mobileNumber}>
                                    <span>+91</span>
                                    <input autoComplete='off' onChange={setPhoneNumber} maxLength={10} placeholder='Enter mobile number' value={phone} type="tel" name="tel" id="tel" />
                                </div>
                                {/* button  */}
                                <button onClick={otpGenerator} disabled={btnDisable}>Continue</button>
                            </form>

                            {/* policy accept  */}
                            <div className={styles.condition}>
                                <span>By continuing, you agree to our <Link href={'/TandC'}>Terms of service</Link> & <Link href={'/privacyPolicy'}>Privacy policy</Link>.</span>
                            </div>
                        </div>}

                        {/* otp window  */}
                        {otpWindow == true && <div className={styles.otpWindowContainer}>
                            {/* back button  */}
                            <div className={styles.backButton}><NavigateBeforeIcon onClick={() => { setOtpWindow(false); setInterval1(clearInterval); setTimer('00:30'); setInvalidOtpMsg(false) }} className={styles.backIcon} sx={{ fontSize: 25 }} /></div>
                            {/* heading  */}
                            <div className={styles.otpHeading}><h1>OTP Verification</h1></div>
                            {/* message  */}
                            <div className={styles.message}>
                                OTP has been sent to <span>+91 {phone}</span>
                            </div>

                            {/* otp container  */}
                            <OtpContainer setEnterOtp={setEnterOtp} />

                            {/* invalid otp message  */}
                            <div className={styles.invalidOtpMsg}>
                                {invalidOtpMsg == true && <span>Invalid OTP</span>}
                            </div>

                            {/* resend  */}
                            <div className={styles.countDown}>
                                {resendOtp == false && <span className={styles.timer}>{timer}</span>}
                                {resendOtp == true && <span onClick={(e) => { otpGenerator(e); setResendOtp(false) }} className={styles.resend}>Resend Otp</span>}
                            </div>
                        </div>}

                        {/* name window for new user  */}
                        {userNameWindow == true && <div className={styles.userNameContainer}>
                            <TextField
                                helperText=" "
                                id="demo-helper-text-aligned-no-helper"
                                sx={{ width: '50%' }}
                                label="Name"
                                value={name}
                                onChange={(e) => { setName(e.target.value) }}
                            />
                            {/* button  */}
                            <button disabled={btnDisable2} onClick={(e) => { e.preventDefault(); login() }} style={{ width: '75%' }} className={styles.loginBtn}>Continue</button>
                        </div>}

                        {/* admin password window  */}
                        {adminPasswordWindow == true && <div className={styles.adminPassword}>
                            <div className={styles.adminPasswordContainer}>
                                <span className={styles.loginText}>Admin Password</span>

                                <FormControl sx={{ m: 1, width: '30ch' }} variant="outlined">
                                    <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
                                    <OutlinedInput
                                        value={adminPassword}
                                        onChange={(e) => { setAdminPassword(e.target.value) }}
                                        id="outlined-adornment-password"
                                        type={showPassword ? 'text' : 'password'}
                                        endAdornment={
                                            <InputAdornment position="end">
                                                <IconButton
                                                    aria-label="toggle password visibility"
                                                    onClick={handleClickShowPassword}
                                                    onMouseDown={handleMouseDownPassword}
                                                    edge="end"
                                                >
                                                    {showPassword ? <VisibilityOff /> : <Visibility />}
                                                </IconButton>
                                            </InputAdornment>
                                        }
                                        label="Password"
                                    />
                                </FormControl>

                                <button onClick={adminLogin} className={styles.loginBtn}>Continue</button>
                            </div>
                        </div>}

                        {/* login successful window  */}
                        {loginSuccessWindow == true && <div className={styles.loginSuccessWindow}>
                            <CheckCircleIcon sx={{ color: '#43a047', fontSize: 30 }} />
                            <span>Login Successful</span>
                        </div>}
                    </Dialog>

                    {/* for login user  */}
                    {userActive == true && <div>
                        <div id="basic-button"
                            aria-controls={open3 ? 'basic-menu' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open3 ? 'true' : undefined}
                            onClick={handleClick3} className={styles.userProfile}>
                            <PersonIcon sx={{ fontSize: 30 }} /><div className={styles.loginName}>Profile</div>
                        </div>
                        {/* dropdown  */}
                        <Menu
                            id="basic-menu"
                            anchorEl={anchorEl2}
                            open={open3}
                            onClose={handleClose3}
                            disableScrollLock
                            MenuListProps={{
                                'aria-labelledby': 'basic-button',
                            }}
                        >
                            <MenuItem className={styles.userDropdown} onClick={() => { router.push('/myAccount'); handleClose3() }}>My account</MenuItem>
                            <MenuItem className={styles.userDropdown} onClick={logout}>Logout</MenuItem>
                        </Menu>
                    </div>}
                </div>

                {/* <!-- Cart --> */}
                <div className={styles.cartConatiner}>
                    <div className={styles.cart} onClick={toggleDrawer}>
                        <Badge badgeContent={prodCount} color='success' invisible={badgeShow}>
                            <ShoppingCartOutlinedIcon sx={{ fontSize: 30 }} />
                        </Badge>
                        <div className={styles.loginName}>Cart</div>
                    </div>
                </div>

                {/* sidebar */}
                <SwipeableDrawer
                    anchor='right'
                    open={sidebar}
                    onClose={() => { setSidebar(false) }}
                >
                    {/* billing details  */}
                    {addressWindow == false && <div className={styles.sidebar}>

                        <div className={styles.cartHeding}>
                            <h1>My Cart</h1>
                            <div onClick={() => { setSidebar(false) }} className={styles.closeImg}><CloseIcon /></div>
                        </div>

                        {/* /* item-list  */}
                        <div className={styles.cartListContainer}>
                            <div className={styles.cartList}>
                                {/* item-list-heading  */}
                                {Object.keys(cart).length != 0 && <div className={styles.listContainerHead}>
                                    <h4>{prodCount} items in your cart</h4>
                                    <button onClick={clearCart}>Clear</button>
                                </div>}

                                {/* when cart empty */}
                                {Object.keys(cart).length == 0 && <div className={styles.emptyCart}><Image src={'/empty-cart.png'} width={100} height={100} alt='Empty-cart' />
                                    <div className={styles.firstPara}>Your cart is Empty!</div>
                                    <div className={styles.secondPara}>Your favourite items are just a click away</div>
                                    <Link href={'/'}><button onClick={(e) => { e.preventDefault(); setSidebar(false) }}>Start Shopping</button></Link>
                                </div>}

                                {Object.keys(cart).map((k) => {
                                    return <>
                                        <div key={k} className={styles.cartContainer}>
                                            <div className={styles.cartItems}>
                                                <div className={styles.cartItemsImg}>
                                                    <img src={cart[k].img} alt='' height={60} width={60} />
                                                </div>
                                                <div className={styles.cartItemsAbout}>
                                                    <div className={styles.cartItemsDetail}>
                                                        {/* item-name */}
                                                        <div className={styles.cartItemsName}>
                                                            {cart[k].name}
                                                        </div>

                                                        {/* item-weight */}
                                                        <div className={styles.cartItemsWeight}>{cart[k].size}</div>

                                                        {/* item-price  */}
                                                        <div className={styles.cartItemsPrice}>₹{cart[k].price}</div>
                                                    </div>

                                                    {/* qty-button  */}
                                                    <div className={styles.cartItemsQty}>
                                                        <div className={styles.cartItemsQtybtn}>
                                                            <div onClick={() => { removeFromCart(k, 1) }}><RemoveIcon sx={{ width: 20, color: '#fff' }} /></div>

                                                            <span>{cart[k].qty}</span>

                                                            <div onClick={() => { addToCart(k, 1, cart[k].title, cart[k].price, cart[k].size, cart[k].img) }}><AddIcon sx={{ width: 20, color: '#fff' }} /></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                })}

                            </div>

                            {/* billing details  */}
                            {Object.keys(cart).length != 0 && <div className={styles.billingDetailsContainer}>
                                <div className={styles.billingDetailsHead}>
                                    <ReceiptLongOutlinedIcon sx={{ fontSize: 23 }} />
                                    <h3>Bill Summary</h3>
                                </div>
                                {/* details  */}
                                <div className={styles.billingDetails}>
                                    {/* subtotal  */}
                                    <div className={styles.billCharges}>
                                        <span>Subtotal</span>
                                        <span>₹{subTotal}</span>
                                    </div>
                                    {/* handling charge  */}
                                    <div className={styles.billCharges}>
                                        <span>Handling Charge
                                            <span>
                                                {/* icon */}
                                                <InfoOutlinedIcon onClick={handleClick}
                                                    variant="contained" aria-describedby={id} sx={{ fontSize: 14 }} />
                                                {/* popover  */}
                                                <Popover
                                                    id={id}
                                                    open={open}
                                                    anchorEl={anchorEl}
                                                    onClose={handleClose}
                                                    anchorOrigin={{
                                                        vertical: 'center',
                                                        horizontal: 'left',
                                                    }}
                                                    transformOrigin={{
                                                        vertical: 'center',
                                                        horizontal: 'right',
                                                    }}
                                                >
                                                    <div className={styles.popoverConatiner}>
                                                        <h4>Handling Charge</h4>
                                                        <p>A charge towards handling of products in your order at our store</p>
                                                    </div>
                                                </Popover>
                                            </span>
                                        </span>
                                        <span>₹{handlingCharge}</span>
                                    </div>
                                    {/* delivery charge  */}
                                    <div className={styles.billCharges}>
                                        <span>Delivery Charge
                                            <span>
                                                {/* icon  */}
                                                <InfoOutlinedIcon onClick={handleClick2}
                                                    variant="contained" aria-describedby={id} sx={{ fontSize: 14 }} />
                                                {/* popover  */}
                                                <Popover
                                                    id={id}
                                                    open={open2}
                                                    anchorEl={anchorEl1}
                                                    onClose={handleClose2}
                                                    anchorOrigin={{
                                                        vertical: 'center',
                                                        horizontal: 'left',
                                                    }}
                                                    transformOrigin={{
                                                        vertical: 'center',
                                                        horizontal: 'right',
                                                    }}
                                                >
                                                    <div className={styles.popoverConatiner}>
                                                        <h4>Delivery Charge</h4>
                                                        <div className={styles.popoverDeliveryCharge}>
                                                            <span>For order below ₹99<span>₹23</span>
                                                            </span>
                                                            <span>For order above ₹99<span>FREE</span></span>
                                                        </div>
                                                    </div>
                                                </Popover>
                                            </span>
                                        </span>
                                        <span>₹{DeliveryCharge}</span>
                                    </div>
                                    {/* delivery partner tip  */}
                                    {tipAmount > 0 && <div className={styles.billCharges}>
                                        <span>Delivery Partner Tip</span>
                                        <span>₹{tipAmount}</span>
                                    </div>}
                                </div>
                                {/* grand total  */}
                                {<div className={styles.grandTotal}>
                                    <span>Grand Total</span>
                                    <span>₹{grandTotal}</span>
                                </div>}
                            </div>}

                            {/* delivery partner tip  */}
                            {Object.keys(cart).length != 0 && <div className={styles.tipContainer}>
                                <div className={`${styles.billingDetailsHead} ${styles.tipDetails}`}>
                                    <div style={{ display: 'flex' }}>
                                        <DeliveryDiningOutlinedIcon sx={{ fontSize: 25 }} />
                                        <h3>Delivery Partner Tip</h3>
                                    </div>
                                    {tipAmount > 0 && <div className={styles.tipAmount}>{'₹' + tipAmount}
                                        <span onClick={() => { setTipAmount(0); setTip1(false); setTip2(false); setTip3(false) }}>Clear</span>
                                    </div>}
                                </div>
                                <div className={styles.deliveryTip}>
                                    <p>Your help is deeply appreciated. 100% of amount goes to your delivery partner</p>
                                    <div className={styles.tipBox}>
                                        <div className={styles.tips}>
                                            <button disabled={tip1} onClick={(e) => { e.preventDefault(); addTip(10); }}><Image alt='' src={'/coin.png'} height={20} width={20} />₹10</button>
                                            <button disabled={tip2} onClick={(e) => { e.preventDefault(); addTip(20) }}><Image alt='' src={'/coin2.png'} height={20} width={20} />₹20</button>
                                            <button disabled={tip3} onClick={(e) => { e.preventDefault(); addTip(35) }}><Image alt='' src={'/coin3.png'} height={20} width={20} />₹35</button>
                                        </div>
                                        <div className={styles.customTip}>
                                            {/* button  */}
                                            {customTipInput == false && <button onClick={(e) => {
                                                e.preventDefault()
                                                setCustomTipInput(true)
                                            }}><AutoAwesomeOutlinedIcon sx={{
                                                fontSize: 25,
                                                color: '#f9a825'
                                            }} /><span>Custom</span></button>}
                                            {/* textfield  */}
                                            {customTipInput == true && <FormControl sx={{ m: 1, width: '100%' }} variant="outlined">
                                                <InputLabel htmlFor="outlined-adornment-password">Amount</InputLabel>
                                                <OutlinedInput
                                                    id="outlined-adornment-password"
                                                    type={'number'}
                                                    value={customTip}
                                                    onChange={(e) => { setCustomTip(e.target.value) }}
                                                    endAdornment={
                                                        <InputAdornment position="end">
                                                            <div onClick={(e) => {
                                                                setTipAmount(parseInt(customTip) + 0)
                                                                setCustomTipInput(false)
                                                            }} className={styles.addcustomTip}>ADD</div>
                                                        </InputAdornment>
                                                    }
                                                    label="Password"
                                                />
                                            </FormControl>}
                                        </div>
                                    </div>
                                </div>
                            </div>}
                        </div>

                        {/* button  */}
                        {Object.keys(cart).length != 0 &&
                            <div className={styles.cartProceed}>
                                <div className={styles.btnCart} onClick={proceed}><button>Proceed  ₹{grandTotal}</button></div>
                            </div>
                        }
                    </div>}

                    {/* addresses  */}
                    {addressWindow == true && <div className={styles.addressBar}>
                        {/* heading  */}
                        <div className={styles.cartHeding}>
                            <div className={styles.addressBarHead}><ArrowBackIcon sx={{ cursor: 'pointer' }} onClick={() => { setAddressWindow(false) }} /><h1 style={{ fontSize: '18px' }}>Select delivery address</h1></div>
                        </div>

                        {/* container  */}
                        <div style={{ gap: '15px' }} className={styles.cartListContainer}>
                            {/* add address  */}
                            <div onClick={() => openAdressFormWindow()} className={styles.addAddress}>
                                <AddIcon color='success' />
                                <div style={{ color: 'green' }}>Add a new address</div>
                            </div>

                            {/* saved address  */}
                            <div className={styles.savedAddressesContainer}>
                                <div className={styles.savedAddHeading}>Your saved addresses</div>
                                {/* saved addresses  */}
                                <div className={styles.savedAddressesList}>
                                    {/* address */}
                                    {<div className={styles.savedAdd}>
                                        {/* icon  */}
                                        <div style={{ marginTop: '4px' }}><PersonPinIcon /></div>
                                        {/* address details  */}
                                        <div className={styles.addressdetails}>
                                            <h3>Home</h3>
                                            <span>dncdjcndjcndjcndjnc sjnffrgdgdgdg drgrdgergerge rgergergergere</span>
                                            <span style={{ marginTop: '2px', cursor: 'pointer' }}><EditOutlinedIcon sx={{ fontSize: '15px' }} /></span>
                                        </div>
                                    </div>}
                                </div>
                            </div>
                        </div>
                    </div>}
                </SwipeableDrawer>

                {/* address form  */}
                <Dialog
                    open={openAddressForm}
                    TransitionComponent={Transition}
                    keepMounted
                    onClose={closeAddressFormatWindow}
                    aria-describedby="alert-dialog-slide-description"
                >
                    <AddressForm closeAddressForm={closeAddressFormatWindow} />
                </Dialog>

            </nav>
            {/* end of navbar1 */}

            {/* <!-- navigation-2 --> */}
            <nav id={styles.navbar2}>
                <div className={styles.nav2Container}>
                    <div className={styles.navitems}>
                        <div className={styles.navitem}><Link className={styles.navLink} href={'/'}><button disabled={active1}>Home</button></Link></div>
                        <div className={styles.navitem}><Link className={styles.navLink} href={'/aboutUs'}><button disabled={active2}>About Us</button></Link></div>
                        <div className={styles.navitem}><Link className={styles.navLink} href={'/orders'}><button disabled={active3}>My Order</button></Link></div>
                        <div className={styles.navitem}><Link className={styles.navLink} href={'/contactUs'}><button disabled={active4}>Contact Us</button></Link></div>
                    </div>

                    {/* category  */}
                    <div className={styles.categorySection}>
                        <Button className={styles.category}
                            id="basic-button1"
                            aria-controls={open ? 'basic-menu1' : undefined}
                            aria-haspopup="true"
                            aria-expanded={open ? 'true' : undefined}
                            onClick={handleClick4}
                            disableRipple
                        >
                            Category<ArrowDropDownIcon />
                        </Button>

                        {/* dropdown  */}
                        <Menu
                            id="basic-menu1"
                            anchorEl={anchorEl3}
                            open={open4}
                            onClose={handleClose4}
                            MenuListProps={{
                                'aria-labelledby': 'basic-button1',
                            }}
                            sx={{
                                '&& .MuiTouchRipple-rippleVisible': {
                                    backgroundColor: '#E8F5E9'
                                },
                                maxHeight: '60vh',
                            }}
                        >
                            <MenuItem onClick={handleClose4}>
                                <ListItemIcon>
                                    <DeleteForeverOutlinedIcon />
                                </ListItemIcon>
                                <ListItemText>Cut</ListItemText>
                            </MenuItem>
                            <MenuItem onClick={handleClose4}>
                                <ListItemIcon>
                                    <DeleteForeverOutlinedIcon />
                                </ListItemIcon>
                                <ListItemText>Cut</ListItemText>
                            </MenuItem>
                        </Menu>
                    </div>
                </div>
                {/* category list  */}

                {/* Biscuits & Snacks
                    Dryfruits
                    Tea & Coffee
                    Dal & Rice
                    Masala
                    Atta
                    Oil & Ghee
                    Salt & Sugar
                    Personal & Baby care
                    Cleaning & Household
                    Pooja-path */}
            </nav>
            {/* end of navbar 2 */}


        </>
    )
}

export default Navbar