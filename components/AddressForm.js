import React from 'react'
import styles from '@/styles/addressForm.module.css'
import CloseIcon from '@mui/icons-material/Close';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useState,useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify'

import TextField from '@mui/material/TextField';
import MyLocationOutlinedIcon from '@mui/icons-material/MyLocationOutlined';

const AddressForm = (props) => {


    const [button1, setButton1] = useState('contained')
    const [button2, setButton2] = useState('outlined')
    const [button3, setButton3] = useState('outlined')
    const [addressType, setAddressType] = useState('home')
    const [buildingName, setBuildingName] = useState('')
    const [floor, setFloor] = useState('')
    const [area, setArea] = useState('')
    const [nearbyLand, setNearbyLand] = useState('')
    const [name, setName] = useState('')
    const [mobile, setMobile] = useState('')
    const [btnDisabled, setBtnDisabled] = useState(true)


    // useeffect for btn disable 
    useEffect(() => {
        if(buildingName!=''&&area!=''&&name!=''&&mobile!=''){
            setBtnDisabled(false)
        }else{setBtnDisabled(true)}
    }, [buildingName,area,name,mobile])
    


    // button active function 
    const buttonActive = (e) => {
        console.log(e.target.id)
        if (e.target.id == 0) {
            setButton1('contained')
            setButton2('outlined')
            setButton3('outlined')
            setAddressType('home')
        } else if (e.target.id == 1) {
            setButton2('contained')
            setButton1('outlined')
            setButton3('outlined')
            setAddressType('work')
        } else if (e.target.id == 2) {
            setButton3('contained')
            setButton1('outlined')
            setButton2('outlined')
            setAddressType('other')
        }
    }

    // address form details 
    const handleDetails = (e) => {
        if (e.target.id == 0) {
            setBuildingName(e.target.value)
        } else if (e.target.id == 1) {
            setFloor(e.target.value)
        } else if (e.target.id == 2) {
            setArea(e.target.value)
        } else if (e.target.id == 3) {
            setNearbyLand(e.target.value)
        } else if (e.target.id == 4) {
            setName(e.target.value)
        } else if (e.target.id == 5) {
            setMobile(e.target.value)
        }
    }

    // address saved function 
    const savedAddress = async (e) => {
        let token = localStorage.getItem('token')
        try {
            await axios.post(`${process.env.NEXT_PUBLIC_HOST}/api/Public/userAddress`, {
                data: { addressType, buildingName, floor, nearbyLand, name, area, mobile, token }
            }).then((response) => {
                if (response.data.success == true) {
                    toast.success(' Address add successfully. ', {
                        position: "top-left",
                        autoClose: 1000,
                        hideProgressBar: true,
                        closeOnClick: false,
                        pauseOnHover: false,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                    });
                    props.closeAddressForm()
                    setAddressType('')
                    setBuildingName('')
                    setFloor('')
                    setNearbyLand('')
                    setName('')
                    setArea('')
                    setMobile('')
                }
                else {
                    toast.error('Address did not add successfully! ', {
                        position: "top-left",
                        autoClose: 1000,
                        hideProgressBar: true,
                        closeOnClick: false,
                        pauseOnHover: false,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                    });
                }
            }).catch((error) => {
                console.log(error);
            });
        } catch (error) {
            console.log(error)
        }
    }


    return (
        <div className={styles.container}>
            {/* heading  */}
            <div className={styles.heading}>
                Enter Your Address
                <div style={{ position: 'absolute', right: 4 }}><CloseIcon fontSize='small' onClick={props.closeAddressForm} /></div>
            </div>

            {/* address details form  */}
            <div className={styles.addressFormContainer}>
                {/* address type  */}
                <div className={styles.addressType}>
                    <h5>Save address as*</h5>
                    {/* buttons  */}
                    <Stack direction="row" spacing={1}>
                        {/* button 1  */}
                        <Button onClick={buttonActive} id='0' variant={button1} startIcon={<MyLocationOutlinedIcon />} size='small' color='success'>Home</Button>
                        {/* button 2  */}
                        <Button onClick={buttonActive} id='1' variant={button2} startIcon={<MyLocationOutlinedIcon />} color='success' size='small'>Work</Button>
                        {/* button 3 */}
                        <Button onClick={buttonActive} id='2' variant={button3} startIcon={<MyLocationOutlinedIcon />} color='success' size='small'>Other</Button>
                    </Stack>
                </div>

                {/* building name */}
                <div className={styles.buildingDetails}>
                    <TextField
                        id="0"
                        label={'Flat /House no. /Building name*'}
                        value={buildingName}
                        color='success'
                        sx={{ width: '100%' }}
                        onChange={handleDetails}
                    />
                </div>

                {/* floor  */}
                <div className={styles.buildingDetails}>
                    <TextField
                        id="1"
                        label={'Floor(Optional)'}
                        color='success'
                        sx={{ width: '100%' }}
                        value={floor}
                        onChange={handleDetails}
                    />
                </div>

                {/* area  */}
                <div className={styles.buildingDetails}>
                    <TextField
                        id="2"
                        label={'Area /Sector*'}
                        color='success'
                        sx={{ width: '100%' }}
                        value={area}
                        onChange={handleDetails}
                    />
                </div>

                {/* nearby lendmark  */}
                <div className={styles.buildingDetails}>
                    <TextField
                        id="3"
                        label={'Nearby landmark (Optional)'}
                        color='success'
                        sx={{ width: '100%' }}
                        value={nearbyLand}
                        onChange={handleDetails}
                    />
                </div>

                {/* user details */}
                <div className={styles.userDetailsContainer}>
                    <h5>Enter your details</h5>

                    {/* details form  */}
                    <div className={styles.userDetailForm}>
                        {/* name */}
                        <TextField
                            id="4"
                            label={'Your Name*'}
                            color='success'
                            sx={{ width: '100%' }}
                            value={name}
                            onChange={handleDetails}
                            size='small'
                        />
                        {/* mobile number */}
                        <TextField
                            id="5"
                            label={'Mobile number*'}
                            color='success'
                            sx={{ width: '100%' }}
                            value={mobile}
                            onChange={handleDetails}
                            size='small'
                        />
                    </div>
                </div>
            </div>

            {/* saved address button  */}
            <div className={styles.savedButton}>
                <Button size='large' sx={{ width: '75%', textTransform: 'capitalize' }} onClick={savedAddress} disabled={btnDisabled} color='success' variant="contained">Save Address</Button>
            </div>

        </div>
    )
}

export default AddressForm