import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

export default function Login({onLogin,goToRegister})
{
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('')

    return(
        <div className="container shadow-lg card p-4 mx-auto " style={{maxWidth:"300",marginTop:'170px'}}>
            <h3 className="text-center text-primary mb-3">Login</h3>
            <input type="email" className="form-control mb-2" placeholder="Enter Email ID" value={email} onChange={(e)=>setEmail(e.target.value) }/>
            <input type="password" className="form-control mb-3" placeholder="Enter Password" value={password} onChange={(e)=>setPassword(e.target.value) }/>
            <button className="btn btn-primary w-100" onClick={()=>onLogin(email,password)}>Login</button>
            <button className="btn btn-primary w-100 mt-2" onClick={goToRegister}>Register</button>
        </div>
    );
}