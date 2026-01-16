
import { useState } from 'react';
import './form.css'
import { useForm, ValidationError } from '@formspree/react'
export default function Form(){
      const [state, handleSubmit] = useForm("xzzayqnz");
      const [myinpo , setmyinpo ] = useState({Name:"" , Email:"" , message:"" })
return(

    <div id='myform'>
           <form  onSubmit={(e)=> {e.preventDefault() ,handleSubmit , setmyinpo({Name:"" , Email:"" , message:"" })}}>
        <label>Name</label>
        <input value={myinpo.Name} autoComplete='off' name='name' type="text" placeholder='Your Name' onChange={(e)=> setmyinpo({...myinpo , Name:e.target.value})}/>
           <ValidationError 
        prefix="Name" 
        field="name"
        errors={state.errors}
      />
        <label>Email</label>
        <input value={myinpo.Email} autoComplete='off' name='email' type="email" placeholder='Your Email' onChange={(e)=> setmyinpo({...myinpo , Email:e.target.value})}/>
        <ValidationError 
        prefix="Email" 
        field="email"
        errors={state.errors}
      />
        <label>Message</label>
        <textarea value={myinpo.message} autoComplete='off' name='message' placeholder='Your Message' onChange={(e)=> setmyinpo({...myinpo , message:e.target.value})}></textarea>
        <ValidationError 
        prefix="Message" 
        field="message"
        errors={state.errors}
      />
        <button type='submit'>Send Message</button>
    </form>

    <p>"If you encounter any issues or problems while using our website, please fill out this form. Our team will
         get in touch with you as soon as possible to help resolve your issue."</p>
    </div>
 
)
}