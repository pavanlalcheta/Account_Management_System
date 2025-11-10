import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';

export default function Account({user,onUpdate,onLogout})
{
    const [name,setName] = useState(user.name);
    const [email,setEmail] = useState(user.email);

    return(
        <>
            <div className='container card p-4'style={{marginTop:"140px"}}>
                <h3>Account Information</h3>
                
                {/* Name field editing */}
                
                <label className='form-label'>Name</label>
                <input type='text' className='form-control mb-3' value={name} 
                onChange={(e)=>setName(e.target.value)}></input>

                {/* Email field editing */}

                <label className='form-label'>Email</label>
                <input type='email' className='form-control mb-3' value={email} 
                onChange={(e)=>setEmail(e.target.value)}></input>

                <button className='btn btn-primary w-100 ' onClick={()=>onUpdate(name,email)} >Update</button>
                <button className='btn btn-primary w-100 mt-3 ' onClick={onLogout}>Logout</button>
            </div>
        </>
    );
}