import { useState, useEffect } from 'react'
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import AdminNavbar from '@/components/AdminNavbar'
import '@/styles/globals.css'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import { useRouter } from 'next/router';
import { toast } from 'react-toastify'
import LoadingBar from 'react-top-loading-bar'
import Head from 'next/head'
import AdminSideNav from '@/components/AdminSideNav'
import PartnersSideNav from '@/components/PartnersSideNav'


export default function App({ Component, pageProps }) {

  const [cart, setcart] = useState({})
  const [subTotal, setsubTotal] = useState(0)
  const [progress, setProgress] = useState(0)
  const [badgeShow, setbadgeShow] = useState()
  const [DeliveryCharge, setDeliveryCharge] = useState()
  const [prodCount, setProdCount] = useState()
  const [products, setProducts] = useState({
    prod: [],
    searchValue: ''
  })
  const router = useRouter()

  useEffect(() => {
    router.events.on('routeChangeStart', () => {
      setProgress(40)
    })

    router.events.on('routeChangeComplete', () => {
      setProgress(100)
    })

    if (router.pathname !== "/catProducts/[slug]") {
      sessionStorage.clear()
    }


    try {
      if (localStorage.getItem("cart")) {
        setcart(JSON.parse(localStorage.getItem("cart")));
        saveCart(JSON.parse(localStorage.getItem("cart")))
      }
    } catch (error) {
      console.error(error);
      localStorage.removeItem('cart');
    }

    console.log(JSON.parse(localStorage.getItem('cart')))

  }, [router.query])




  // logout function
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('name')
    toast.info(' You have been logout !', {
      position: "top-left",
      autoClose: 1000,
      hideProgressBar: true,
      closeOnClick: false,
      pauseOnHover: false,
      draggable: true,
      progress: undefined,
      theme: "light",
    });

    setTimeout(() => {
      router.push(process.env.NEXT_PUBLIC_HOST)
    }, 1500);
  }

  // products show 
  const productsSearch = (prod, val) => {
    setProducts({
      prod: prod,
      searchValue: val
    })
  }

  // save item into localstorage method
  const saveCart = (myCart) => {

    localStorage.setItem("cart", JSON.stringify(myCart))

    let subt = 0;
    let prod = 0
    let keys = Object.keys(myCart);
    for (let i = 0; i < keys.length; i++) {
      subt = subt + myCart[keys[i]].price * myCart[keys[i]].qty;
    }

    Object.values(myCart).map(item => { prod = prod + item.qty })
    setProdCount(prod)

         
    setsubTotal(subt);
    subt<99 ? setDeliveryCharge(23) : setDeliveryCharge(0) 
    Object.values(myCart).length == 0 ? setbadgeShow(true) : setbadgeShow(false)
    // localStorage.setItem("total", subt)
  }


  // add to cart method
  const addToCart = async (itemCode, qty, name, price, size, img, price2, size2, itemCode2) => {
    let newCart = cart;
    if (price2 && size2) {
      if (itemCode2 in cart) {
        newCart[itemCode2].qty = cart[itemCode2].qty + qty;
      }
      else {
        newCart[itemCode2] = { qty: 1, name, price: price2, size: size2, img };
      }
    }
    else {
      if (itemCode in cart) {
        newCart[itemCode].qty = cart[itemCode].qty + qty;
      }
      else {
        newCart[itemCode] = { qty: 1, name, price, size, img };
      }
    }

    setcart(newCart);
    saveCart(newCart);
  }

  // remove from cart method 
  const removeFromCart = (itemCode, qty) => {

    let newCart = cart;
    if (itemCode in cart) {
      newCart[itemCode].qty = cart[itemCode].qty - qty;
    }
    if (newCart[itemCode].qty <= 0) {
      delete newCart[itemCode];
    }

    setcart(newCart);
    saveCart(newCart);
  }

  // clear cart function 
  const clearCart = () => {
    setcart({})
    saveCart(setcart)
    setsubTotal(0)
  }


  return <>
    <Head>
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1" />
    </Head>
    <LoadingBar
      color='#43a047'
      progress={progress}
      waitingTime={300}
      onLoaderFinished={() => setProgress(0)}
    />
    <ToastContainer />

    {/* for admin dashboard  */}
    {router.asPath.includes('/admin') && <>
      {/* admin navbar  */}
      <AdminNavbar productsSearch={productsSearch} logout={logout} cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} subTotal={subTotal} DeliveryCharge={DeliveryCharge} clearCart={clearCart}></AdminNavbar>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 4fr', height: '90vh' }}>
        <AdminSideNav />

        {/* components  */}
        <Component products={products} productsSearch={productsSearch} logout={logout} badgeShow={badgeShow} subTotal={subTotal} cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} DeliveryCharge={DeliveryCharge}  {...pageProps} />
      </div>
    </>}

    {/* for partners  */}
    {router.asPath.includes('/partners') && <>
      {/* navbar  */}
      <Navbar productsSearch={productsSearch} logout={logout} cart={cart} addToCart={addToCart} badgeShow={badgeShow} removeFromCart={removeFromCart} subTotal={subTotal} DeliveryCharge={DeliveryCharge} clearCart={clearCart} />

      {!router.asPath.includes('/partners/partnerRegister') && <div style={{ display: 'grid', gridTemplateColumns: '1fr 4fr', height: '87vh' }}>
        <PartnersSideNav />

        {/* components  */}
        <Component products={products} productsSearch={productsSearch} logout={logout} subTotal={subTotal} badgeShow={badgeShow} cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} DeliveryCharge={DeliveryCharge}  {...pageProps} />
      </div>}

      {router.asPath.includes('/partners/partnerRegister') && <Component products={products} productsSearch={productsSearch} logout={logout} subTotal={subTotal} cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} DeliveryCharge={DeliveryCharge}  {...pageProps} />}


    </>}

    {/* for user  */}
    {!router.asPath.includes('/admin') && !router.asPath.includes('/partners') && <>
      {/* user navbar  */}
      <Navbar productsSearch={productsSearch} logout={logout} cart={cart} addToCart={addToCart} prodCount={prodCount} badgeShow={badgeShow} removeFromCart={removeFromCart} subTotal={subTotal} DeliveryCharge={DeliveryCharge} clearCart={clearCart} />

      {/* components  */}
      <Component products={products} productsSearch={productsSearch} logout={logout} subTotal={subTotal} prodCount={prodCount} badgeShow={badgeShow} cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} DeliveryCharge={DeliveryCharge}  {...pageProps} />
    </>}

    {/* footer  */}
    <Footer />
  </>
}
