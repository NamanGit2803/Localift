import React from 'react'
import styles from '@/styles/Partners/partnerRegister.module.css'
import { useState, useEffect } from 'react';
import OtpContainer from '@/components/OtpContainer';
import Map from '@/components/Map';
import { useRouter } from 'next/router';


import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import { styled } from '@mui/material/styles';
import StoreOutlinedIcon from '@mui/icons-material/StoreOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import HistoryEduOutlinedIcon from '@mui/icons-material/HistoryEduOutlined';
import Button2 from '@mui/joy/Button';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import TextField from '@mui/material/TextField';
import Divider from '@mui/material/Divider';
import InputAdornment from '@mui/material/InputAdornment';
// import { DemoContainer } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { borderColor } from '@mui/system';
import Checkbox from '@mui/material/Checkbox';



// steps levels 
const steps = [
    {
        label: 'Account register',
        icon: <AccountCircleOutlinedIcon />
    },
    {
        label: 'Store information',
        icon: <StoreOutlinedIcon />
    },
    {
        label: 'Store documents',
        icon: <ArticleOutlinedIcon />
    },
    {
        label: 'Partner contarct',
        icon: <HistoryEduOutlinedIcon />
    },
];


// steps connector
const QontoConnector = styled(StepConnector)(({ theme }) => ({
    [`&.${stepConnectorClasses.alternativeLabel}`]: {
        top: 0,
        left: 'calc(-50% + 0)',
        right: 0,
    },
    [`&.${stepConnectorClasses.active}`]: {
        [`& .${stepConnectorClasses.line}`]: {
            borderColor: '#784af4',
        },
    },
    [`&.${stepConnectorClasses.completed}`]: {
        [`& .${stepConnectorClasses.line}`]: {
            borderColor: '#784af4',
        },
    },
    [`& .${stepConnectorClasses.line}`]: {
        borderColor: '#eaeaf0',
        borderTopWidth: 3,
        borderRadius: 1,
        ...theme.applyStyles('dark', {
            borderColor: theme.palette.grey[800],
        }),
    },
}));

// custom input 
const CssTextField = styled(TextField)({
    '& label.Mui-focused': {
        color: 'black',
    },
    '& .MuiInput-underline:after': {
        borderBottomColor: '#000',
    },
    '& .MuiOutlinedInput-root': {
        '& fieldset': {
            borderColor: '#E0E3E7',
        },
        '&:hover fieldset': {
            borderColor: '#B2BAC2',
        },
        '&.Mui-focused fieldset': {
            borderColor: '#000',
        },
    },
});




const partnerRegister = () => {


    const [activeStep, setActiveStep] = useState(1);
    const [phone, setPhone] = useState('')
    const [btnDisable, setBtnDisable] = useState(true)
    const [btnDisable2, setBtnDisable2] = useState(false)
    const [otpWindow, setOtpWindow] = useState(false)
    const [otp, setOtp] = useState('')
    const [enterOtp, setEnterOtp] = useState('')
    const [invalidOtpMsg, setInvalidOtpMsg] = useState(false)
    const [storeName, setStoreName] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [storeNo, setStoreNo] = useState('')
    const [city, setCity] = useState('')
    const [area, setArea] = useState('')
    const [nearLandmark, setNearLandmark] = useState('')
    const [timing, setTiming] = useState({
        openingTime: '',
        closingTime: '',
        sundayOpeningTime: '',
        sundayClosingTime: '',
    })
    const [openingDays, setOpeningDays] = useState([])
    const [timer, setTimer] = useState('')
    const [resendOtp, setResendOtp] = useState(false)
    const [interval1, setInterval1] = useState(0)
    const [weeksDay, setWeeksDay] = useState(true)
    const [sundayTiming, setSundayTiming] = useState(false)
    const [storeId, setStoreId] = useState('')

    // router 
    const router = useRouter()


    // step handle functions 
    const handleNext = () => {
        if (activeStep == 3) {
            regComplete()
        } else {
            if(activeStep==2){
                generateStoreId()
            }
            setActiveStep((prevActiveStep) => prevActiveStep + 1);
        }
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    // registration complete 
    const regComplete = ()=>{
        
        router.push(`${process.env.NEXT_PUBLIC_PARTNERS}/Partner/id=${storeId}`)
    }

    // steps icons 
    const stepIcon = (index) => {
        if (index == 0) {
            return <AccountCircleOutlinedIcon sx={{ fontSize: '26px', color: 'black' }} />
        } else if (index == 1) {
            return activeStep == 1 || activeStep == 2 || activeStep == 3 ? <StoreOutlinedIcon sx={{ fontSize: '26px', color: 'black' }} /> : <StoreOutlinedIcon sx={{ fontSize: '26px', color: '#757575' }} />
        } else if (index == 2) {
            return activeStep == 2 || activeStep == 3 ? <ArticleOutlinedIcon sx={{ fontSize: '26px', color: 'black' }} /> : <ArticleOutlinedIcon sx={{ fontSize: '26px', color: '#757575' }} />
        } else {
            return activeStep == 3 ? <HistoryEduOutlinedIcon sx={{ fontSize: '26px', color: 'black' }} /> : <HistoryEduOutlinedIcon sx={{ fontSize: '26px', color: '#757575' }} />
        }
    }

    // set phone number 
    const setPhoneNumber = (e) => {
        let pattern = /^[0-9]*$/
        if (pattern.test(e.target.value)) {
            setPhone(e.target.value)
        }
    }

    useEffect(() => {
      console.log(storeId)
    }, [storeId])
    
    // button enable/ disable 
    useEffect(() => {
        if (phone.length == 10) {
            setBtnDisable(false)
        } else {
            setBtnDisable(true)
        }
    }, [phone])

    // otp verify 
    useEffect(() => {
        if (enterOtp.length == 4) {
            if (otp == enterOtp) {
                handleNext()
                setOtpWindow(false)
                setInterval1(clearInterval);
                setTimer('00:30');
                setInvalidOtpMsg(false)
            } else {
                setInvalidOtpMsg(true)
            }
        } else {
            setInvalidOtpMsg(false)
        }
        console.log(enterOtp)
    }, [enterOtp])

    useEffect(() => {
        console.log(otp)
    }, [otp])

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

    // all days and perticular days 
    const handleDays = (e) => {
        if (e.target.checked == false) {
            setWeeksDay(true)
            setSundayTiming(false)
        } else {
            setWeeksDay(false)
            setSundayTiming(true)
        }
    }

    // select weeks day     
    const daySelect = (e) => {
        if (e.target.name == 'sunday') {
            e.target.checked ? setSundayTiming(true) : setSundayTiming(false)
        }
    }

    // generate store id 
    const generateStoreId = ()=>{
       setStoreId(Date.now().toString(36) + Math.random().toString(36).substring(2, 12).padStart(10, 0))
    }

    // handle details 
    const handleDetails = (e)=>{
        if(e.target.id == 0){
            setStoreName(e.target.value)
        }else if(e.target.id == 1){
            setName(e.target.value)
        }else if(e.target.id == 2){
            setEmail(e.target.value)
        }else if(e.target.id == 3){
            setStoreNo(e.target.value)
        }else if(e.target.id == 4){
            setCity(e.target.value)
        }else if(e.target.id == 5){
            setArea(e.target.value)
        }else if(e.target.id == 6){
            setNearLandmark(e.target.value)
        }
    }




    return (
        <section className={styles.container}>
            {/* step conatiner  */}
            <div className={styles.regStepContainer}>
                <h2>Complete your registration</h2>
                <Box sx={{ maxWidth: 400 }}>
                    <Stepper sx={{ fontSize: '17px' }} activeStep={activeStep} connector={<QontoConnector />} orientation="vertical">
                        {steps.map((step, index) => (
                            <Step key={step.label}>
                                <StepLabel
                                    StepIconComponent={() => stepIcon(index)}
                                    optional={
                                        index === steps.length - 1 ? (
                                            <Typography variant="caption">Last step</Typography>
                                        ) : null
                                    }>
                                    {step.label}
                                </StepLabel>
                            </Step>
                        ))}
                    </Stepper>
                    {<Box sx={{ mb: 2 }}>
                        <Button
                            variant="contained"
                            disabled={activeStep == 0 ? true : btnDisable2}
                            onClick={handleNext}
                            sx={{ mt: 1, mr: 1, color: '#9fa6ad', backgroundColor: 'black', '&:hover': { backgroundColor: 'black', color: '#9fa6ad' }, '&:active': { backgroundColor: '#424242', color: '#9fa6ad' }, '&:disabled': { backgroundColor: '#424242', color: '#9fa6ad' } }}
                        >
                            {activeStep === steps.length - 1 ? 'Finish' : 'Continue'}
                        </Button>
                        <Button
                            disabled={activeStep === 0}
                            onClick={handleBack}
                            sx={{ mt: 1, mr: 1, color: 'black' }}
                        >
                            Back
                        </Button>
                    </Box>}
                </Box>


            </div>

            {/* information container  */}
            {/* register account  */}
            {activeStep == 0 && <div className={styles.accountRegContainer}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.6rem', color: '#37474f' }}>Register account</h1>
                {/* mobile input  */}
                {otpWindow == false && <div className={styles.loginContainer}>
                    <h1>Register & Grow with Us</h1>
                    <form onSubmit={(e) => { e.preventDefault(); btnDisable == false ? otpGenerator(e) : null }}>
                        <div className={styles.mobileNumber}>
                            <span>+91</span>
                            <input autoComplete='off' onChange={setPhoneNumber} maxLength={10} placeholder='Enter mobile number' value={phone} type="tel" name="tel" id="tel" />
                        </div>
                        {/* button  */}
                        <Button2 onClick={otpGenerator} disabled={btnDisable} sx={{ backgroundColor: 'black', width: '100%', '&:hover': { backgroundColor: 'black' }, '&:active': { backgroundColor: '#424242' }, '&:disabled': { backgroundColor: '#424242' } }} size="md">Continue</Button2>
                    </form>
                </div>}

                {/* otp window  */}
                {otpWindow == true && <div className={styles.otpWindowContainer}>
                    {/* back button  */}
                    <div className={styles.backButton}><NavigateBeforeIcon onClick={() => { setOtpWindow(false); setInterval1(clearInterval); setTimer('00:30'); setInvalidOtpMsg(false) }} className={styles.backIcon} sx={{ fontSize: 25 }} /></div>
                    {/* heading  */}
                    <div className={styles.otpHeading}><h2>OTP Verification</h2></div>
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
            </div>}

            {/* store information  */}
            {activeStep == 1 && <div className={styles.storeInfoContainer}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.6rem', color: '#37474f' }}>Store information</h1>
                <div style={{ display: 'flex', flexDirection: 'column', rowGap: '20px' }}>
                    {/* store name  */}
                    <div className={styles.inputContainer}>
                        <h3>Store Name</h3>
                        <Divider />
                        <CssTextField id='0' value={storeName} onChange={handleDetails} label="Store name*" />
                    </div>
                    {/* owner details  */}
                    <div className={styles.inputContainer}>
                        <h3>Owner details</h3>
                        <Divider />
                        {/* name  */}
                        <CssTextField value={name} label="Full name*" id="1" onChange={handleDetails}/>
                        {/* email  */}
                        <CssTextField onChange={handleDetails} value={email} label="Email*" id="2 " />
                        {/* mobile  */}
                        <CssTextField defaultValue={phone} slotProps={{
                            input: {
                                readOnly: true,
                                startAdornment: <InputAdornment position="start">+91</InputAdornment>,
                            },
                        }} label="Mobile Number" id="3" />
                    </div>
                    {/* store timing  */}
                    <div className={styles.inputContainer}>
                        <h3>Store timing</h3>
                        <Divider />
                        {/* opening time  */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', columnGap: '10px' }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <TimePicker ampm={false} label="Opening time" />
                            </LocalizationProvider>
                            {/* closing time  */}
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <TimePicker ampm={false} label="Closing time" />
                            </LocalizationProvider>
                        </div>

                        {sundayTiming == true && <h4 style={{ fontSize: '15px' }}>Add sunday opening timing</h4>}

                        {/* sunday opening time  */}
                        {sundayTiming == true && <div style={{ display: 'flex', justifyContent: 'space-between', columnGap: '10px' }}>
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <TimePicker ampm={false} label="Opening time" />
                            </LocalizationProvider>
                            {/* closing time  */}
                            <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <TimePicker ampm={false} label="Closing time" />
                            </LocalizationProvider>
                        </div>}
                        {/* opening days  */}
                        <div style={{ display: 'flex', flexDirection: 'column', rowGap: '4px' }}>
                            <h4>Opening Days</h4>
                            {/* checkbox  all days*/}
                            <FormControlLabel
                                value="end"
                                control={<Checkbox onChange={handleDays} sx={{
                                    color: 'black',
                                    '&.Mui-checked': {
                                        color: 'black',
                                    },
                                }} />}
                                label="Opening all days"
                                labelPlacement="end"
                            />
                            {weeksDay == true && <h4 style={{ fontSize: '15px' }}>Or</h4>}
                            {/* days  */}
                            {weeksDay == true && <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                                <div className={styles.dayButton}>
                                    <FormControlLabel
                                        value="end"
                                        control={<Checkbox size='small' onChange={(e) => { daySelect(e) }} name='monday' sx={{
                                            color: 'black',
                                            '&.Mui-checked': {
                                                color: 'black',
                                            },
                                        }} />}
                                        label="Monday"
                                        labelPlacement="end"
                                    />
                                </div>
                                <div className={styles.dayButton}> <FormControlLabel
                                    value="end"
                                    control={<Checkbox size='small' onChange={(e) => { daySelect(e) }} name='tuesday' sx={{
                                        color: 'black',
                                        '&.Mui-checked': {
                                            color: 'black',
                                        },
                                    }} />}
                                    label="Tuesday"
                                    labelPlacement="end"
                                />
                                </div>
                                <div className={styles.dayButton}> <FormControlLabel
                                    value="end"
                                    control={<Checkbox size='small' onChange={(e) => { daySelect(e) }} name='wednesday' sx={{
                                        color: 'black',
                                        '&.Mui-checked': {
                                            color: 'black',
                                        },
                                    }} />}
                                    label="Wednesday"
                                    labelPlacement="end"
                                />
                                </div>
                                <div className={styles.dayButton}> <FormControlLabel
                                    value="end"
                                    control={<Checkbox size='small' onChange={(e) => { daySelect(e) }} name='thursday' sx={{
                                        color: 'black',
                                        '&.Mui-checked': {
                                            color: 'black',
                                        },
                                    }} />}
                                    label="Thursday"
                                    labelPlacement="end"
                                />
                                </div>
                                <div className={styles.dayButton}> <FormControlLabel
                                    value="end"
                                    control={<Checkbox size='small' onChange={(e) => { daySelect(e) }} name='friday' sx={{
                                        color: 'black',
                                        '&.Mui-checked': {
                                            color: 'black',
                                        },
                                    }} />}
                                    label="Friday"
                                    labelPlacement="end"
                                />
                                </div>
                                <div className={styles.dayButton}> <FormControlLabel
                                    value="end"
                                    control={<Checkbox size='small' onChange={(e) => { daySelect(e) }} name='saturday' sx={{
                                        color: 'black',
                                        '&.Mui-checked': {
                                            color: 'black',
                                        },
                                    }} />}
                                    label="Saturday"
                                    labelPlacement="end"
                                />
                                </div>
                                <div className={styles.dayButton}> <FormControlLabel
                                    value="end"
                                    control={<Checkbox size='small' onChange={(e) => { daySelect(e) }} name='sunday' sx={{
                                        color: 'black',
                                        '&.Mui-checked': {
                                            color: 'black',
                                        },
                                    }} />}
                                    label="Sunday"
                                    labelPlacement="end"
                                />
                                </div>
                            </div>}
                        </div>
                    </div>
                    {/* store address  */}
                    <div style={{ marginBottom: '5rem' }} className={styles.inputContainer}>
                        <h3>Store Address</h3>
                        <Divider />
                        <div><Map /></div>
                        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
                            {/* shop/building no  */}
                            <CssTextField sx={{ width: '48%' }} label="Store / Building no.(Optional)*" id="3" onChange={handleDetails} value={storeNo} />
                            {/* city  */}
                            <CssTextField sx={{ width: '48%' }} value={city} onChange={handleDetails} label="City" slotProps={{
                                // input: {
                                //     readOnly: true,
                                // },
                            }} id="4" />
                        </div>
                        {/* area/sector  */}
                        <CssTextField label="Area / Sector / Locality*" id="5" onChange={handleDetails} value={area} />
                        {/* nearby area  */}
                        <CssTextField label="Add any nearby landmark(Optional)" id="6" onChange={handleDetails} value={nearLandmark} />
                    </div>
                </div>
            </div>}

            {/* store documents  */}
            {activeStep == 2 && <div className={styles.storeInfoContainer}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.6rem', color: '#37474f' }}>Store documents</h1>
                {/* store name  */}
                <div style={{ display: 'flex', flexDirection: 'column', rowGap: '20px' }}>
                    <div className={styles.inputContainer}>
                        <h3>Store Name</h3>
                        <Divider />
                        <CssTextField label="Store name*" id="custom-css-outlined-input" />
                    </div>
                    {/* owner details  */}
                    <div className={styles.inputContainer}>
                        <h3>Owner details</h3>
                        <Divider />
                        {/* name  */}
                        <CssTextField label="Full name*" id="custom-css-outlined-input" />
                        {/* email  */}
                        <CssTextField label="Email*" id="custom-css-outlined-input" />
                        {/* mobile  */}
                        <CssTextField defaultValue={phone} slotProps={{
                            input: {
                                readOnly: true,
                                startAdornment: <InputAdornment position="start">+91</InputAdornment>,
                            },
                        }} label="Mobile Number" id="custom-css-outlined-input" />
                    </div>
                    {/* store address  */}
                    <div style={{ marginBottom: '5rem' }} className={styles.inputContainer}>
                        <h3>Store Address</h3>
                        <Divider />
                        <div><Map /></div>
                        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
                            {/* shop/building no  */}
                            <CssTextField sx={{ width: '48%' }} label="Store / Building no.(Optional)*" id="custom-css-outlined-input" />
                            {/* city  */}
                            <CssTextField sx={{ width: '48%' }} label="City" slotProps={{
                                input: {
                                    readOnly: true,
                                },
                            }} id="custom-css-outlined-input" />
                        </div>
                        {/* area/sector  */}
                        <CssTextField label="Area / Sector / Locality*" id="custom-css-outlined-input" />
                        {/* nearby area  */}
                        <CssTextField label="Add any nearby landmark(Optional)" id="custom-css-outlined-input" />
                    </div>
                </div>
            </div>}

            {/* partner contract  */}
            {activeStep == 3 && <div className={styles.storeInfoContainer}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.6rem', color: '#37474f' }}>Store documents</h1>
                {/* store name  */}
                <div style={{ display: 'flex', flexDirection: 'column', rowGap: '20px' }}>
                    <div className={styles.inputContainer}>
                        <h3>Store Name</h3>
                        <Divider />
                        <CssTextField label="Store name*" id="custom-css-outlined-input" />
                    </div>
                    {/* owner details  */}
                    <div className={styles.inputContainer}>
                        <h3>Owner details</h3>
                        <Divider />
                        {/* name  */}
                        <CssTextField label="Full name*" id="custom-css-outlined-input" />
                        {/* email  */}
                        <CssTextField label="Email*" id="custom-css-outlined-input" />
                        {/* mobile  */}
                        <CssTextField defaultValue={phone} slotProps={{
                            input: {
                                readOnly: true,
                                startAdornment: <InputAdornment position="start">+91</InputAdornment>,
                            },
                        }} label="Mobile Number" id="custom-css-outlined-input" />
                    </div>
                    {/* store address  */}
                    <div style={{ marginBottom: '5rem' }} className={styles.inputContainer}>
                        <h3>Store Address</h3>
                        <Divider />
                        <div><Map /></div>
                        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
                            {/* shop/building no  */}
                            <CssTextField sx={{ width: '48%' }} label="Store / Building no.(Optional)*" id="custom-css-outlined-input" />
                            {/* city  */}
                            <CssTextField sx={{ width: '48%' }} label="City" slotProps={{
                                input: {
                                    readOnly: true,
                                },
                            }} id="custom-css-outlined-input" />
                        </div>
                        {/* area/sector  */}
                        <CssTextField label="Area / Sector / Locality*" id="custom-css-outlined-input" />
                        {/* nearby area  */}
                        <CssTextField label="Add any nearby landmark(Optional)" id="custom-css-outlined-input" />
                    </div>
                </div>
            </div>}
        </section>
    )
}

export default partnerRegister