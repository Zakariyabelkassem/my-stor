import './sendproduct.css'
import { useState } from 'react'

export default function Sendproduct({data , setdata ,setchecksend}){
    const [mydata ,setmydata] = useState({Name:"" , LastName:"" , Gmail:""})
console.log(mydata)


    function sendresult(){
        let result = mydata 
        let bigdata = [result , ...data]
        localStorage.setItem("newdata" , JSON.stringify(bigdata))
      setdata([])
      localStorage.removeItem("mycart")
      setchecksend(false)
    }

// function  sendresult(){

// }


    return(
        <div className='inputs'>
            <h2>Enter your information</h2>
            <form onSubmit={(e)=>{e.preventDefault() ; sendresult()} }>
                <label>Name</label>
                <input onChange={(e)=> setmydata({...mydata , Name:e.target.value})} type="text" placeholder='Your Name'/>
                <label>Last Name</label>
                <input onChange={(e)=> setmydata({...mydata , LastName:e.target.value})} type="text" placeholder='Your Last Name'/>
                <label>Gmail</label>
                <input onChange={(e)=> setmydata({...mydata , Gmail:e.target.value})} type="text" placeholder='Your Gmail'/>
                <button>Submit</button>
            </form>
        </div>
    )
}