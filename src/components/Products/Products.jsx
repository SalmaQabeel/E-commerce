import axios from "axios"
import { useState , useContext} from "react"
import { useEffect } from "react"
import Loader from "../../components/Loader/Loader"
import { Link } from "react-router-dom"
import { cartContext } from "../../Context/CartContext"
import toast from "react-hot-toast"
import CategorySlider from "../Slider/Slider"



export default function Products() {

  let {addProductToCart} = useContext(cartContext); 
  
  const [product, setProduct] = useState([])

  const [isLoading , setLoading] = useState(true);


    async function addProductItem(id){
    let response = await addProductToCart(id)
    console.log('response',response); 
        if(response.data.status=='success'){
            toast.success(response.data.message)
          }
          else{
            toast.error(response.data.message)
          }
    }




  function getProducts(){
    axios.get('https://ecommerce.routemisr.com/api/v1/products')
    .then( ({data})=>{console.log(data.data)
      setLoading(false)
      setProduct(data.data)} )
      

    .catch( ()=>{
      setLoading(false)
    } )
  }

  useEffect( ()=>{
    getProducts();
  } , [])

  return (
  
    <div className="container">


    <div className="px-4"> 
      {/* Slider above products */}
      <CategorySlider />

      <h2 className="text-secondary py-4">All Products</h2>

      <div className="container">
      </div>

      </div> 


      {!isLoading ?
      <div className="d-flex flex-wrap">
        {product.map( (productInfo)=>{
          return(
            <>
            <div className="w-25 px-4 styleProduct">
            <Link to={`/productdetails/${productInfo.id}`}className="text-decoration-none">
              <img src={productInfo.imageCover} className="w-100" alt={productInfo.title} />
              <span className="text-dark d-block"> {productInfo.category.name} </span>
              <span className=" d-block text-danger"> {productInfo.title.split(' ').slice(0,3).join(' ')} </span>

              <div className="d-flex justify-content-between my-2">

              <span className="text-dark">{productInfo.price} EGP</span>
              <span className="text-danger">{productInfo.ratingsQuantity}<i className="fas fa-star text-warning"></i></span>
              </div>

            </Link>
            <button onClick= {()=>{addProductItem(productInfo.id)}} className='btn bg-dark text-white p-2 m-2 w-50'>Add To Cart</button>
            </div>
            </>
          ) 

        } )}

      </div> :
      <Loader/>
    }
      

    </div>

    
  )
}
