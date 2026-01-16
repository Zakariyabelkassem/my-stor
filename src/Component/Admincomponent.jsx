import { useNavigate } from 'react-router-dom';
import './admincomponent.css'
import { useState } from 'react'

export default function Admincomponent({setmydata , mydata}) {  
    const [myproduct , setmyproduct] = useState({img:"" , name:"" , price:"" , Quantity:""})
  


function handleimg(e){
    let image = e.target.files[0] ;
    let responce = new FileReader() ;

    responce.onloadend = ()=> {
        setmyproduct({...myproduct , img:responce.result})

    }
    responce.readAsDataURL(image)

}

console.log(myproduct)
const Navigat = useNavigate()
function LOgout()
{
Navigat(-2)
}

function send(){  

      if(myproduct.img !== "" && myproduct.name !== "" && myproduct.price !== ""){
        setmydata([...mydata , myproduct ])
          let array1 = [...mydata ,myproduct]

localStorage.setItem("mydata" , JSON.stringify(array1))

    }
  setmyproduct({img:"" , name:"" , price:"" , Quantity:""})
}




let data = mydata.map((item)=>{
    return(
             <div className='cardproduct'>
                    <img src={item.img}/>
                    <h3>{item.name}</h3>
                    <button>click me</button>
                </div>
    )

})

    return(
        <div className='parentdiv'>
            <div className='products'>
               {data}
            </div>

            <div className='upload'>
                <h2>add new product</h2>
                <form onSubmit={(e)=> e.preventDefault()}>
                     <label htmlFor="img" className='addimg'>New Img</label>
             <input type="file" onChange={handleimg} name='img' id='img' />
             <label htmlFor="">Product Name</label>
             <input value={myproduct.name} autoComplete='off' type="text" onChange={(e)=> setmyproduct({...myproduct , name:e.target.value})} placeholder='Product Name!'/>
             <label htmlFor="">Product Price</label>
             <input value={myproduct.price} autoComplete='off' type="Number" onChange={(e)=> setmyproduct({...myproduct , price:e.target.value})}  placeholder='Product Price!'/>
             <input value={myproduct.Quantity} autoComplete='off' type="Number" onChange={(e)=> setmyproduct({...myproduct , Quantity:e.target.value})}  placeholder='Product Price!'/>
             <button onClick={send}>Submit</button>
             <button onClick={LOgout}>LOG OUT !</button>
                </form>
            </div>
        </div>
    )
}