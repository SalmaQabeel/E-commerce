import { createBrowserRouter , RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './App.css'
import Layout from './components/Layout/Layout';
import Brand from './components/Brand/Brand'
import Carts from './components/Carts/Carts'
import Login from './components/Login/Login'
import Products from './components/Products/Products'
import SignUp from './components/SignUp/SignUp';
import NotFound from './components/NotFound/NotFound'
import ProductDetails from './components/ProductDetails/ProductDetails'
import UserContextProvider from './Context/UserContext';
import ProductedRoutes from './components/ProductedRoutes/ProductedRoutes';
import CartContextProvider from './Context/CartContext';




function App() {

  let routers = createBrowserRouter([
    {path : '' , element : <Layout/> , children : [
      {path : 'products' , element : <ProductedRoutes><Products/></ProductedRoutes>},
      {path : 'brand' , element : <ProductedRoutes><Brand/></ProductedRoutes>},
      {path : 'carts' , element : <ProductedRoutes><Carts/></ProductedRoutes>},
      {index : true , element :<Login/>},
      {path : 'signup' , element : <SignUp/>},
      {path : 'productdetails/:id' , element : <ProductedRoutes><ProductDetails/></ProductedRoutes>},
      {path : '*' , element : <NotFound/>},
    ]}
  ])

  return (
    <>
    <CartContextProvider>
    <UserContextProvider>

        <RouterProvider router = {routers}></RouterProvider>
        <Toaster/>

  
    </UserContextProvider>
    </CartContextProvider>
    
    </>
  )
}

export default App
