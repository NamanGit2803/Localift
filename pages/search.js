import React from 'react'
import styles from '@/styles/searchProductPage.module.css'
import styles2 from '@/styles/productCard.module.css'
import { useRouter } from 'next/router';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';


// components 
import HistoryIcon from '@mui/icons-material/History';
import Stack from '@mui/material/Stack';
import RemoveIcon from '@mui/icons-material/Remove';
import AddIcon from '@mui/icons-material/Add';
import Select, { selectClasses } from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import KeyboardArrowDown from '@mui/icons-material/KeyboardArrowDown';
import Skeleton from '@mui/material/Skeleton';

const SearchProduct = ({ products, addToCart, cart, removeFromCart, subTotal }) => {

  const [productsLength, setProductsLength] = useState(0)
  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)
  const [price, setPrice] = useState(1)
  const [load, setLoad] = useState(false)


  const router = useRouter()

  // useeffect 1 
  useEffect(() => {
    products.prod = []
    console.log(products)
  }, [router.query])

  // useeffect 2 
  useEffect(() => {

    if (products.prod.length == 0) {
      setProductsLength(0)
    } else {
      setProductsLength(products.prod.length)
    }

    if (localStorage.getItem('search')) {
      let hist = JSON.parse(localStorage.getItem('search'))
      hist = hist.toString()
      hist = hist.split(',')
      setHistory(hist)
      setShowHistory(true)
    }

    if (!localStorage.getItem('search')) {
      setShowHistory(false)
    }

  }, [products])

  // clear history function 
  const clearHistory = () => {
    localStorage.removeItem('search')
    setShowHistory(false)
    return
  }

  // product size change 
  const sizeChange = (e) => {
    e.preventDefault()

    if (e.target.id == 'size1') {
      setPrice(1)
    } else if (e.target.id == 'size2') {
      setPrice(2)
    }
  }

  // fetch product 
  



  return (
    <section className={styles.searchProductPageContainer}>
      {/* suggestion & history  */}
      <div className={styles.suggestionConatiner}>
        {/* history  */}
        {products.searchValue.length <= 1 && showHistory == true && <div className={styles.historyContainer}>
          <div className={styles.historyHead}>
            <div className={styles.historyHead2}>
              <HistoryIcon sx={{ fontSize: 18, color: '#616161' }} />
              <h3>Recent searches</h3>
            </div>
            <span onClick={clearHistory}>Clear</span>
          </div>
          <div className={styles.searchHistory}>
            <Stack direction="row" spacing={2}>
              {history.map((hist) => { return <div className={styles.history}>{hist}</div> })}
            </Stack>
          </div>
        </div>}

        {/* suggestion  */}
        {productsLength > 0 && products.searchValue.length > 1 && <div className={styles.suggestion}>
          {load == false && <Stack direction="row" spacing={2}>
            <div className={styles.history}>1</div>
            <div className={styles.history}>1</div>
          </Stack>}
          {load == true && <Stack direction="row" spacing={2}>
            <Skeleton variant="rounded" width={100} height={35} />
            <Skeleton variant="rounded" width={100} height={35} />
            <Skeleton variant="rounded" width={100} height={35} />
            <Skeleton variant="rounded" width={100} height={35} />
            <Skeleton variant="rounded" width={100} height={35} />
          </Stack>}
        </div>}
      </div>

      {/* products  */}
      {productsLength > 0 && products.searchValue.length > 1 && <div className={styles.productsConatiner}>
        {/* head  */}
        <div className={styles.productsConatinerHead}><h3>Showing result for "{products.searchValue}"</h3></div>

        {/* products conatiner  */}
        <div className={styles.productsBox}>

          {/* product card  */}
          {products.prod.map((item) => {
            return <div key={item._id} className={styles2.cardConatiner}>
              {/* image  */}
              <div className={styles2.cardImgContainer}>
                <Link href={`/Product/${item.slug}`}>
                  <div className={styles2.cardImg}>
                    <img src={item.img} height={50} width={50} alt='img' />
                  </div>
                </Link>
              </div>

              {/* details conatiner  */}
              <div className={styles2.productDetailContainer}>
                <div className={styles2.productDetail1}>
                  <Link href={`/Product/${item.slug}`}><div className={styles2.productName}>{item.title}</div>
                    {/* for single size  */}
                    {!item.size2 && <div className={styles2.productWeight}>{item.size}</div>}
                  </Link>
                  {/* for multiple size  */}
                  {item.size2 && <div className={styles2.multipleWeightContainer}>
                    <Select
                      defaultValue={'size1'}
                      onChange={sizeChange}
                      size='sm'
                      indicator={<KeyboardArrowDown sx={{ fontSize: 20 }} />}
                      sx={{
                        height: 30,
                        [`& .${selectClasses.indicator}`]: {
                          transition: '0.2s',
                          [`&.${selectClasses.expanded}`]: {
                            transform: 'rotate(-180deg)',
                          },
                        },
                      }}
                    >
                      <Option label={item.size} className={styles2.multipleWeight} id='size1' value="size1">
                        {item.size}
                        <span>₹{item.price}</span>
                      </Option>
                      <Option label={item.size2} className={styles2.multipleWeight} id='size2' value="size2">
                        {item.size2}
                        <span>₹{item.price2}</span>
                      </Option>
                    </Select>
                  </div>}
                </div>

                <div className={styles2.productDetail2}>
                  {/* price  */}
                  {!item.size2 && <div className={styles2.productPrice}>₹{item.price}</div>}

                  {/* when multiple price  */}
                  {/* price 1 */}
                  {item.size2 && price == 1 && <div className={styles2.productPrice}>₹{item.price}</div>}
                  {/* price 2  */}
                  {item.size2 && price == 2 && <div className={styles2.productPrice}>₹{item.price2}</div>}

                  {/* if single size - button  */}
                  {!item.size2 && <div className={styles2.productAdd}>
                    {item.id in cart == false && <button onClick={(e) => {
                      e.preventDefault()
                      addToCart(item.id, 1, item.title, item.price, item.size, item.img)
                    }}>ADD</button>}

                    {/* when item not in cart  */}
                    {item.id in cart == true && <div className={styles2.cartItemsQtybtn}>
                      <div onClick={() => { removeFromCart(item.id, 1) }}><RemoveIcon sx={{ width: 15, color: '#fff' }} /></div>

                      <span>{cart[item.id].qty}</span>

                      <div onClick={() => { addToCart(item.id, 1, item.title, item.price, item.size, item.img) }}><AddIcon sx={{ width: 15, color: '#fff' }} /></div>
                    </div>}
                  </div>}

                  {/* if multiple size - button */}
                  {item.size2 && <div className={styles2.productAdd}>
                    {price == 1 && item.id in cart == false && <button onClick={(e) => {
                      e.preventDefault()
                      addToCart(item.id, 1, item.title, item.price, item.size, item.img)
                    }}>ADD</button>}

                    {/* when item not in cart  */}
                    {price == 1 && item.id in cart == true && <div className={styles2.cartItemsQtybtn}>
                      <div onClick={() => { removeFromCart(item.id, 1) }}><RemoveIcon sx={{ width: 15, color: '#fff' }} /></div>

                      <span>{cart[item.id].qty}</span>

                      <div onClick={() => { addToCart(item.id, 1, item.title, item.price, item.size, item.img) }}><AddIcon sx={{ width: 15, color: '#fff' }} /></div>
                    </div>}

                    {/* size2  */}
                    {price == 2 && item.id2 in cart == false && <button onClick={(e) => {
                      e.preventDefault()
                      addToCart(item.id, 1, item.title, 0, 0, item.img, item.price2, item.size2, item.id2)
                    }}>ADD</button>}

                    {/* when item not in cart  */}
                    {price == 2 && item.id2 in cart == true && <div className={styles2.cartItemsQtybtn}>
                      <div onClick={() => { removeFromCart(item.id2, 1) }}><RemoveIcon sx={{ width: 15, color: '#fff' }} /></div>

                      <span>{cart[item.id2].qty}</span>

                      <div onClick={() => { addToCart(item.id2, 1, item.title, item.price, item.size, item.img) }}><AddIcon sx={{ width: 15, color: '#fff' }} /></div>
                    </div>}
                  </div>}
                </div>
              </div>
            </div>
          })}
        </div>
      </div>}
    </section>
  )
}

export default SearchProduct