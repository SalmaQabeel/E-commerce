import React from 'react'
import { useParams } from 'react-router-dom'
import { useEffect,useState , useContext} from 'react';
import axios from 'axios';
import { cartContext } from '../../Context/CartContext';
import toast from 'react-hot-toast';



export default function ProductDetails() {

let {addProductToCart} = useContext(cartContext); 



let {id} = useParams();   
const [details, setDetails] = useState(null) 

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

    


function getProductDetails(){
    axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`) 

    .then( (response)=>{
        console.log(response.data.data);
        setDetails(response.data.data)

    } )

    .catch( ()=>{} )

    }

    useEffect( ()=>{
    getProductDetails();
    } , [])




return (
    <div className='d-flex flex-wrap justify-content-center align-items-center my-3 gap-3'>

        <div className='w-25'>
            <img src={details?.imageCover} alt={details?.title} className='w-100'/>
        </div>

        <div className='w-50'>
        <h1>{details?.title}</h1>   
        <p className='text-danger'>{details?.description}</p>
        <p className='text-danger'>{details?.category.name}</p>
        
        <div className='d-flex justify-content-between my-2'>
        <span>{details?.price} EGP</span>
        <span className='text-danger'> <i className="fas fa-star text-warning"></i> {details?.ratingsQuantity}</span>
        </div>

        <button onClick= {()=>{addProductItem(details?.id)}} className='btn bg-dark text-white p-2 m-2 w-100'>Add To Cart</button>

        </div>

    </div>
)
}


