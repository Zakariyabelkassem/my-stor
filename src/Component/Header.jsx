
import './Header.css'
import { useState  } from 'react'
import Sendproduct from './Sendproduct.jsx';
import { useNavigate } from 'react-router-dom';

export default function Header({data , setdata}) {      


    const [check , setcheck] = useState(false);
    const [checksend , setchecksend] = useState(false); 

    const navigate = useNavigate() ;

function verifaction(){
navigate('/Verification')
}

function senddata(){
  setchecksend(true)
}

let mytotal = data.reduce((acc , item)=>{
    return acc + +item.price * item.Quantity
} , 0)

 function placeQuantity(d){
    let checking = data.find((da)=> da.name == d.name )
    if(checking){
         let update = data.map((dat)=> dat.name == d.name ? {...dat , Quantity : dat.Quantity + 1} : dat ) ;
         setdata(update)
    console.log(update)
    localStorage.setItem("mycart" , JSON.stringify(update))
    }
   
 }

function MinceQuantity(d){
    let checking = data.find((da)=> da.name == d.name )
    if(checking){
         let update = data.map((dat)=> dat.name == d.name ? {...dat , Quantity : dat.Quantity - 1} : dat ) ;
         setdata(update)
    console.log(update)
    localStorage.setItem("mycart" , JSON.stringify(update))
    }
   
}

const mydata = data.map((d)=>{
return(
      <div className='product'>
        <img src={d.img} />
        <div className='nameandprice'>
            <span>Name : <p>{d.name}</p></span>
            <span>Price: <p>{d.price}</p></span>
        </div>
        <div className='addremove'>
            <button onClick={()=>  placeQuantity(d)} className='bx bx-plus'></button>
            <span>{d.Quantity}</span>
            <button onClick={()=> MinceQuantity(d)} className='bx bx-minus'></button>
        </div>
    </div>
)
})


function deletedata(){
    let deldata =  localStorage.removeItem("mycart") || [] ;
    setdata(deldata)
}
    return (    

       
        
     <header className='header'>

{check && (
     <div className='card'>
        <div className='appbar'>
            <button onClick={deletedata} className='bx bxs-trash'></button>
            <button onClick={senddata} className='buy'>Buy All</button>
            <button onClick={()=> setcheck(false)} className='bx bx-x'></button>
        </div>
  
{mydata}
    
<div className='total'>TOTAL : <span>  {mytotal} </span></div>
 </div>
)}

{checksend && (
    <Sendproduct setdata={setdata} setchecksend={setchecksend} data={data}/>
)}



        <h2>TechNest</h2>
        <nav>
        <ul>

            <li><a href="#section1">Product</a></li>
            <li><a href="#cards">Solution</a></li>
            <li><a href="#sec4">Industries</a></li>
            <li><a href="#myform">For you</a></li>

        </ul>

       <div className='btn'>
        <button onClick={()=> setcheck(true)} className='bx bx-cart-add'></button>
         <button onClick={verifaction} className='bx bxs-user-circle'></button>
       </div>
        </nav>
     </header>
    )
}