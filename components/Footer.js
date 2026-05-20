import React from 'react'
import styles from '@/styles/footer.module.css'
import Image from 'next/image'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid2';
import Stack from '@mui/material/Stack';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import FacebookIcon from '@mui/icons-material/Facebook';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import FormControl from '@mui/joy/FormControl';
import Input from '@mui/joy/Input';
import Button from '@mui/joy/Button';




const Footer = () => {

  const [openPartnerLoginWindow, setOpenPartnerLoginWindow] = useState(false);

  const router = useRouter()

  const handleOpenLoginWindow = () => {
    setOpenPartnerLoginWindow(true);
  };

  const handleCloseLoginWindow = () => {
    setOpenPartnerLoginWindow(false);
  };



  return (
    <>
      {/* footer section */}
      <footer footer id={styles.footer}>
        <Box sx={{ flexGrow: 1 }}>
          <Grid container spacing={2}>
            {/* logo  */}
            <Grid container direction={'column'} spacing={2} size={{ xs: 12, md: 4, lg: 3 }}>
              <div className={styles.logo}>LocaLift</div>
              {/* icons  */}
              <Stack direction="row" spacing={3}>
                <InstagramIcon sx={{ fontSize: '28px', color: 'gray', cursor: 'pointer' }} />
                <LinkedInIcon sx={{ fontSize: '28px', color: 'gray', cursor: 'pointer' }} />
                <XIcon sx={{ fontSize: '28px', color: 'gray', cursor: 'pointer' }} />
                <FacebookIcon sx={{ fontSize: '28px', color: 'gray', cursor: 'pointer' }} />
              </Stack>
            </Grid>
            {/* links  */}
            <Grid container spacing={2} size={{ xs: 12, md: 7, lg: 8 }}>
              <Grid size={{ xs: 6, md: 4, lg: 4 }}>
                <div className={styles.linksContainer}>
                  <Link href={''}>Home</Link>
                  <Link href={''}>About</Link>
                  <Link href={''}>Contact</Link>
                  <Link target='_blank' href={''}>Delivery Areas</Link>
                </div>
              </Grid>
              <Grid size={{ xs: 6, md: 4, lg: 4 }}>
                <div className={styles.linksContainer}>
                  <Link target='_blank' href={''}>Terms</Link>
                  <Link target='_blank' href={''}>Privacy</Link>
                  <Link target='_blank' href={''}>Security</Link>
                </div>
              </Grid>
              <Grid size={{ xs: 6, md: 4, lg: 4 }}>
                <div className={styles.linksContainer}>
                  <Link href={''} onClick={handleOpenLoginWindow}>Partner</Link>
                  {/* login window  */}
                  <Dialog
                    open={openPartnerLoginWindow}
                    onClose={handleCloseLoginWindow}
                    PaperProps={{
                      component: 'form',
                      onSubmit: (event) => {
                        event.preventDefault();
                        const formData = new FormData(event.currentTarget);
                        const formJson = Object.fromEntries(formData.entries());
                        const email = formJson.email;
                        console.log(email);
                        handleClose();
                      },
                    }}
                  >
                    <div className={styles.loginContainer}>
                      <h1>Hello Partner !</h1>
                      {/* email input  */}
                      <FormControl sx={{
                        width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', rowGap: '20px'
                      }}>
                        <Input required size='lg' placeholder="Enter your email" sx={{ width: '90%' }} />
                        {/* button  */}
                        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                          <Button sx={{ backgroundColor: 'black', width: '90%', '&:hover': { backgroundColor: 'black' }, '&:active': { backgroundColor: '#424242' } }} size="md">Continue</Button>
                        </div>
                      </FormControl>
                      {/* register  */}
                      <div style={{fontFamily: 'var(--third-font)'}}>Not register shop yet? <span style={{textDecoration: 'none', color: 'black', fontWeight: 'bold', cursor: 'pointer'}} onClick={()=>{router.push(`${process.env.NEXT_PUBLIC_PARTNERS}/partnerRegister`);handleCloseLoginWindow()}}>Register</span></div>
                    </div>
                  </Dialog>
                  <Link target='_blank' href={''}>Delivery Partner</Link>
                </div>
              </Grid>
            </Grid>
          </Grid>
          {/* divider  */}
          <Divider variant="middle" component="div" sx={{ marginTop: '5rem', marginBottom: '2rem', height: '5px' }} />

          {/* Copyright section  */}
          <div className={styles.copyRightSection}>
            © LocaLift Private Limited, 2024
          </div>
        </Box>
      </footer >
    </>
  )
}

export default Footer