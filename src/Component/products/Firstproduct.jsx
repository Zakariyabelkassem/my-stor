
import './firstproduct.css'
import {useNavigate} from 'react-router-dom'

export default function Firstproduct({setdata , data , newdata}){


    const Nvigate = useNavigate() ;
    console.log(newdata)
    

function clickme(){
if(newdata){
    
    let newd = [...data , newdata];
    setdata(newd)
    localStorage.setItem("mycart" , JSON.stringify(newd));
Nvigate(-1)
   console.log(data)
}

}



    return(

        // {data}
        <div className='myprod'>
            <div className='img'>
                <img src={newdata.img}/>
            </div>
           
        <div className='text'>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Cum, tenetur 
            in labore unde recusandae autem animi veritatis blanditiis minus perspiciatis? Consectetur
            , exercitationem molestiae quisquam ducimus alias similique obcaecati tenetur in!</p>
            <div className='priceandname'>
                 <h3>Name : <span>{newdata.name}</span></h3>
            <h4>Price : <span></span>{newdata.price}</h4>
            </div>
           
            <button onClick={clickme} >Buy Now!</button>
        </div>
        </div>
       
    )
}