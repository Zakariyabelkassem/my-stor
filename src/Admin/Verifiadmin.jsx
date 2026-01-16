import './verifiadmin.css'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function Verifiadmin(){
const  [myverification] = useState({email:"teamz2025@gmail.com" , password :"team12"})
const [inputdata , setinputdata] = useState({email:"" , password : ""})

const mynav = useNavigate()


function handleSubmit(e){
    e.preventDefault() ;
    if(inputdata.email === myverification.email && inputdata.password === myverification.password){
       mynav('/myadmin')
    }else{
        alert("Wrong email or password")
    }
    setinputdata({email:"" , password : ""})
}

    return(
        <div className='Admin'>
            <div className='Verification'>
                  <h2>Admin verification</h2>
            <form onSubmit={handleSubmit} >
                <label>Email</label>
                <input value={inputdata.email} autoComplete='off'  name='hoho' type="text" onChange={(e)=> setinputdata({...inputdata , email:e.target.value})}  placeholder='Your Email' />
                <label>Password</label>
                <input value={inputdata.password} autoComplete='off'  type="password" name='hohahi' onChange={(e)=> setinputdata({...inputdata , password:e.target.value}) }  placeholder='Your Password'/>
                <button>Submit</button>
            </form>
            </div>
          
        </div>
    )
}