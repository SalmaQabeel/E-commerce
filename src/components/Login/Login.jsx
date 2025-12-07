import axios from 'axios';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import * as Yup from 'yup';
import { userContext } from '../../Context/UserContext';
import { useContext } from 'react';

export default function Login() {

let {setLogin} = useContext(userContext)

let navigate = useNavigate();
async function handleLogin(FormData)
{
    console.log('Login' , FormData);
    let response = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signin" , FormData);
    console.log("Full response" , response);
    console.log("Certain response" , response.data)
    if(response.data.message == 'success')
    {
        localStorage.setItem('userToken', response.data.token)
        setLogin(response.data.token)

        navigate('/products');
    }
}

let validationSchema = Yup.object({
    email : Yup.string().required('email is required').email('enter valid email'),
    password : Yup.string().required('password is required').matches(/^[A-Z][a-z0-9]{6,12}$/, 'password is not valid'),
})


let formik = useFormik({
    initialValues:{
        email :'',
        password : '',
    },

    validationSchema : validationSchema,
    onSubmit :handleLogin

})



return (
    <>
    <section className="bg-light py-3 py-md-5">
    <div className="container">
        <div className="row justify-content-center">
            <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
                <div className="card border border-light-subtle rounded-3 shadow-sm">
                    <div className="card-body p-3 p-md-4 p-xl-5">
                        <div className="text-center mb-3">
                            <a href="#!" className='text-danger'><h3 className='text-danger'>Log In</h3></a>
                        </div>
                        <h2 className="fs-6 fw-normal text-center text-secondary mb-4">Enter your details to register</h2>
                        <form onSubmit={formik.handleSubmit} action="#!">
                            <div className="row gy-1 overflow-hidden">
                                <div className="col-12">
                                </div>
                                <div className="col-12">
                                    <div className="form-floating mb-2">
                                        <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="email" className={`form-control ${formik.touched.email && formik.errors.email ? 'is invalid' : ''}`} name="email" value={formik.values.email} id="email" placeholder="name@example.com" required/>
                                        <label htmlFor="email" className="form-label">Email</label>

                                        {formik.touched.email && formik.errors.email ? (
                                            <div className='text-danger'>{formik.errors.email}</div>
                                        ) : null}
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="form-floating mb-2">
                                        <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="password" className={`form-control ${formik.touched.password && formik.errors.password ? 'is invalid' : ''}`} name="password" value={formik.values.password} id="password" placeholder="Password" required/>
                                        <label htmlFor="password" className="form-label">Password</label>

                                        {formik.touched.password && formik.errors.password ? (
                                            <div className='text-danger'>{formik.errors.password}</div>
                                        ): null}
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="form-check">
                                        <input className="form-check-input" type="checkbox" value="" name="iAgree" id="iAgree" required/>
                                        <label className="form-check-label text-secondary" htmlFor="iAgree">I agree to the <a href="#!" className="link-danger text-decoration-none">terms and conditions</a></label>
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="d-grid my-3">
                                        <button className="btn btn-danger btn-lg" type="submit">Log In</button>
                                    </div>
                                </div>
                                
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>
    </>
)
}
