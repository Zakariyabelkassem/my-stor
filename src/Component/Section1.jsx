
import './section.css'
import { useState , useRef, useEffect } from 'react'
export default function Section1(){
    const [counter , setcounter] = useState(0)
    const myref = useRef()
    let mydata = [
        {
        text:"TechNest DGX SparK" ,
        text2:"A Grace Blackwell AI supercomputer on your desk." ,
        btn:"Buy Now" ,
        img:"joshua-ng-1sSfrozgiFk-unsplash.jpg"
    },
    {
        text:"TechNest DGX SparK" ,
        text2:"A Grace Blackwell AI supercomputer on your desk." ,
        btn:"Buy Now" ,
        img:"dao-hi-u-nyVr9B7WHL0-unsplash.jpg"
    },
     {
        text:"Robotics Marketplace" ,
        text2:"Buy the latest developer kits" ,
        btn:"Buy Now" ,
        img:"nubelson-fernandes-Y376h7VN27c-unsplash.jpg"
    },

]

useEffect(()=>{
    const interval = setInterval(()=>{
    setcounter(counter => (counter + 1) % mydata.length) 
    
    },3000)
 return () => clearInterval(interval)
},[])

useEffect(()=>{

        myref.current.style.transform = `translateX(-${counter * 100}%)`
        myref.current.style.transition = "0.5s ease"  
},[counter])

let alldata = mydata.map( (data) =>{
    return(
    <>
    <div  key={data.btn} className='content'>
         <div  className='textandbtn'>
                <h1>{data.text}</h1>
                <h2>{data.text2}</h2>
                <button>{data.btn}</button>
            </div>
            <img src={data.img} />
    </div>
    </>
    )
})
    return(

        <div id='section1'>
          <div className='myda' ref={myref}>
            {alldata}
          </div>
    
        </div>
    )
}