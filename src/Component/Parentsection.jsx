
import Header from './Header.jsx'
import Sec2 from './Sec2.jsx'
import Section1 from './Section1.jsx'
import Title from './Title.jsx'
import Sec3 from './Sec3.jsx'
import Sec4 from './Sec4.jsx'
import Form from './Form.jsx'
import { useEffect } from 'react'
export default function Parentsection({ handleaddata ,mydata , handledatat , setdata , data}) {
    

    function handledata(d){
        let checkimg = data.find((datat)=> datat.name == d.name)
        let update ;
        if(checkimg){

            update = data.map((dat)=> dat.name == d.name ?  {...dat , Quantity : dat.Quantity + 1} : dat)
              
         
        }else {
            let mydata = {
            img:d.img, 
            name:d.name , 
            price:d.price,
            Quantity:d.Quantity
        
        }
         update = [...data , mydata];
        }
        
        
        setdata(update)
        localStorage.setItem("mycart" , JSON.stringify(update));
    }

   useEffect(()=>{
let alldata = JSON.parse(localStorage.getItem("mycart")) || [] ;
setdata(alldata)
   },[])
    return (
        <div>
             <Header data={data} setdata={setdata}/>
               <Title/>
               <Section1/>
               <Sec2/>
               <Sec3 mydata={mydata} handleaddata={handleaddata} handledatat={handledatat} handledata={handledata}/>
               <Sec4/>
               <Form/>
        </div>
    )
}