import React from 'react'
import styles from '@/styles/Partners/home.module.css'
import { experimentalStyled as styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid2';
import { LineChart } from '@mui/x-charts/LineChart';
import Stack from '@mui/material/Stack';

import AssessmentIcon from '@mui/icons-material/Assessment';
import DescriptionIcon from '@mui/icons-material/Description';
import { display } from '@mui/system';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  borderRadius: '15px',
  height: '100%'
}));

const Item2 = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  borderRadius: '15px',
  width: '25%',
  rowGap: '10px'
}));



const index = () => {



  return (
    <section className={styles.container}>
      <Box sx={{ flexGrow: 1 }}>
        <Grid container spacing={{ xs: 2, md: 2 }} >
          <Grid key={index} size={{ xs: 12, sm: 7.5, md: 7.5 }}>
            <Item>
              {/* sales summery  */}
              <div className={styles.salesSummeryContainer}>
                {/* title  */}
                <div className={styles.summery}>
                  <h1>Sales Summery</h1>
                  <h3>Today's Sales</h3>
                </div>
                {/* data  */}
                <div className={styles.todaySalesData}>
                  <Stack direction="row" sx={{ width: '100%' }} spacing={6}>
                    {/* today sales  */}
                    <Item2 sx={{ backgroundColor: '#ffc8db' }}>
                      {/* icon  */}
                      <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
                        <div className={styles.icon}>
                          <AssessmentIcon sx={{ color: '#fff', fontSize: '20px' }} />
                        </div>
                      </div>
                      {/* value */}
                      <div className={styles.salesValue}>
                        <h2>₹ 1k</h2>
                        <h4>Total Sales</h4>
                      </div>
                    </Item2>
                    {/* today order  */}
                    <Item2 sx={{ backgroundColor: '#fff3e0' }}>
                      {/* icon  */}
                      <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
                        <div style={{backgroundColor: '#fb8c00'}} className={styles.icon}>
                          <DescriptionIcon sx={{ color: '#fff', fontSize: '20px' }} />
                        </div>
                      </div>
                      {/* value */}
                      <div className={styles.salesValue}>
                        <h2>200</h2>
                        <h4>Total Order</h4>
                      </div>
                    </Item2>
                    <Item2 sx={{ backgroundColor: '#c8ffca' }}>
                      {/* icon  */}
                      <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
                        <div className={styles.icon}>
                          <AssessmentIcon sx={{ color: '#fff', fontSize: '20px' }} />
                        </div>
                      </div>
                      {/* value */}
                      <div className={styles.salesValue}>
                        <h2>₹ 1k</h2>
                        <h4>Total Sales</h4>
                      </div>
                    </Item2>
                    <Item2 sx={{ backgroundColor: '#e8eaf6' }}>
                      {/* icon  */}
                      <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '12px' }}>
                        <div className={styles.icon}>
                          <AssessmentIcon sx={{ color: '#fff', fontSize: '20px' }} />
                        </div>
                      </div>
                      {/* value */}
                      <div className={styles.salesValue}>
                        <h2>₹ 1k</h2>
                        <h4>Total Sales</h4>
                      </div>
                    </Item2>
                  </Stack>
                </div>
              </div>
            </Item>
          </Grid>

          <Grid key={index} size={{ xs: 12, sm: 4.5, md: 4.5 }}>
            <Item>
              <LineChart
                xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
                series={[
                  {
                    data: [2, 5.5, 2, 8.5, 1.5, 5],
                    area: true,
                  },
                ]}
                width={350}
                height={225}
              />
            </Item>
          </Grid>

          <Grid key={index} size={{ xs: 12, sm: 6, md: 6 }}>
            <Item>{3}</Item>
          </Grid>

          <Grid key={index} size={{ xs: 12, sm: 6, md: 6 }}>
            <Item>{4}</Item>
          </Grid>

        </Grid>
      </Box>

    </section>
  )
}

export default index