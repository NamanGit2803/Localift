import React, { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from '@/styles/navbar.module.css'
import { toast } from 'react-toastify'
import { useRouter } from 'next/router'

// components 

import PersonIcon from '@mui/icons-material/Person';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';


const Navbar = ({ logout }) => {

    const [anchorEl2, setAnchorEl2] = useState(null);
    const [userActive, setUserActive] = useState(false)


    const router = useRouter()

    // open user profile 
    const open3 = Boolean(anchorEl2);
    const handleClick3 = (event) => {
        setAnchorEl2(event.currentTarget);
    };
    const handleClose3 = () => {
        setAnchorEl2(null);
    };

    // useeffect 1
    useEffect(() => {

        // verify user logged in 
        if (localStorage.getItem('token')) {
            setUserActive(true)
        } else {
            setUserActive(false)
        }

    }, [router.query])



    return (
        <>
            {/* Navbar-1 */}
            <nav style={{ display: 'flex', justifyContent: 'space-between', backgroundColor: '#ffffff', height: '70px', borderTop: '1px solid #eceff1', position: 'sticky', top: '0', zIndex: '1000', alignItems: 'center', padding: '5px 3%', borderBottom: '1px solid #eceff1', }}>
                {/* company name  */}
                <div className={styles.logo}>
                    <Link href={'/'}><h1>Localift</h1></Link>
                </div>

                {/* <!-- login panel --> */}
                <div className={styles.login}>
                    {/* login window  */}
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


            </nav>
            {/* end of navbar1 */}

        </>
    )
}

export default Navbar