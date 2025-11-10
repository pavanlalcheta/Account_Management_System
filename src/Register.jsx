import 'bootstrap/dist/css/bootstrap.min.css';
import { use, useState } from 'react';

export default function Register({onRegister,goToLogin})
{
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')

    return(
        <>
            <div className='container shadow-lg card p-4' style={{marginTop:"140px"}}>
                <h3 className='text-center text-primary mb-3'>Register</h3>
                
                {/* Name Input field */}
                
                <input className='form-control mb-3' 
                placeholder='Enter Your Name' value={name}
                onChange={(e)=>setName(e.target.value)}></input>
                
                {/* Email id input field */}

                <input className='form-control mb-3' 
                placeholder='Enter Your Email id' value={email}
                onChange={(e)=>setEmail(e.target.value)}></input>
                
                {/* Password input field */}
                
                <input className='form-control mb-3' 
                placeholder='Enter Your Password' value={password}
                onChange={(e)=>setPassword(e.target.value)}></input>
                
                {/* Register button */}
                
                <button className='btn btn-primary mt-3 w-100'
                onClick={()=>{onRegister(name,email,password)}}>Register</button>
                
                {/* Login button */}

                <button className='btn btn-link w-100 mt-2'
                onClick={goToLogin}>Already have an Account? Login</button>
            </div>
        </>
    );
}