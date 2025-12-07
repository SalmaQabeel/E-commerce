import React, { useContext } from 'react'
import { Link , NavLink, useNavigate} from 'react-router-dom'
import { userContext } from '../../Context/UserContext'
import { cartContext } from '../../Context/CartContext';

export default function Navbar() {

  let navigate = useNavigate;

  let {isLogin , setLogin} = useContext(userContext);
  function LogOut()
  {
    localStorage.removeItem('userToken');
    setLogin(null);
    navigate('/login');
  }

let {cartNumber} = useContext(cartContext)



  return (
    <>
    <nav>
      <div className='d-flex flex-column flex-lg-row justify-content-between pt-2'>
        <div className='logo d-flex flex-column flex-lg-row'>
          <h4 className='text-body'>Fresh Cart</h4>

          {isLogin ?
          <ul className='list-unstyled d-flex flex-column flex-lg-row pt-2'>
            <li> <NavLink to = {'products'} className='text-decoration-none p-2 text-danger'>Products</NavLink> </li>
            <li> <NavLink to = {'brand'} className='text-decoration-none p-2 text-danger'>Brand</NavLink> </li>
            <li> <NavLink to = {'carts'} className='text-decoration-none p-2 text-danger position-relative'>Carts
            <span className="position-absolute top-0 start-100 translate-middle badge bg-warning text-dark rounded-circle">{cartNumber}</span></NavLink> </li>
          </ul> : null
          }
        </div>

        <div className='social'>
          <ul className='list-unstyled d-flex flex-column flex-lg-row pt-2'>
            
            {!isLogin ?
            
          <>
            <li><NavLink to={'signup'} className='text-decoration-none p-2 text-danger'>Sign Up</NavLink></li>
            <li><NavLink to={'login'} className='text-decoration-none p-2 text-danger'>Login</NavLink></li> 
          </>
          :
            <li className='text-decoration-none px-2 text-danger'> <span onClick={()=>{LogOut()}}>Logout</span></li>
            }
            
            <li>
              <i className='fab fa-facebook'></i>
              <i className='fab fa-youtube'></i>
              <i className='fab fa-instagram'></i>
            </li>
        </ul>

        </div>
      </div>
    </nav>
      
    </>
  )
}
