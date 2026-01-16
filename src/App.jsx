
import './App.css'
import Webdoor from './firstpage/Webdoor' ;
import { Route , Routes } from 'react-router-dom';
import Parentsection from './Component/Parentsection.jsx'
import { useState , useEffect } from 'react';
import Firstproduct from './Component/products/Firstproduct.jsx';
import Verifiadmin from './Admin/Verifiadmin.jsx'
import Admincomponent from './Component/Admincomponent.jsx';

function App() {
const [data , setdata] = useState([]) ;
const [newdata , setnewdata] = useState({})
const [addata , setaddata] = useState(null)


const [mydata , setmydata] = useState([])
  // [ {
  //   img:"andrey-matveev-mQxGp9G5Hug-unsplash.jpg",
  //   name:"AORUS",
  //   price:"999",
  //   Quantity:1
  //   },
  // {
  //   img:"olivier-collet-JMwCe3w7qKk-unsplash.jpg",
  //   name:"RYZEN",
  //   price:"890",
  //   Quantity:1
  // },  
  // {
  //   img:"howard-bouchevereau-RSCirJ70NDM-unsplash.jpg",
  //   name:"MACBOOK",
  //   price:"500",
  //   Quantity:1
  // },
  //   {
  //     img:"andrey-matveev-TZ1iky_p1sc-unsplash.jpg",
  //     name:"CORE I5",
  //     price:"499",
  //     Quantity:1
  //   },
  //   {
  //     img:"ivan-shilov-wClKnF71QBk-unsplash.jpg", 
  //     name:"ISSUS",
  //     price:"1099",
  //     Quantity:1
  //   },
  //   {
  //     img:"amr-taha-F8iUi1rb35E-unsplash.jpg",
  //     name:"INTEL I5",
  //     price:"999",
  //     Quantity:1
  //   }])



useEffect(()=>{

let mylocal = JSON.parse(localStorage.getItem("mydata")) || [] ;
// let mynewlocal = mylocal.slice(0 , - 2) hadi katms7 akhir 2 cards wla akhir 2 objects mohim data blif localstorage wsf kanst3mlo slice  ;
setmydata(mylocal)

},[])


function handleaddata(t){
  setaddata(t)


}


function handledatat(d){
setnewdata(d)


}

  return (
    <>

    <Routes>
      <Route path='/' element={<Webdoor/>}/>
      <Route path='/myadmin' element={<Admincomponent mydata={mydata} setmydata={setmydata}/>}/>
      <Route path='/Verification' element={<Verifiadmin/>}/>
      <Route path='/myproduct' element={<Firstproduct setdata={setdata} data={data}  newdata={newdata}/>}></Route>
       <Route path='/myMarket' element={<Parentsection  mydata={mydata} handleaddata={handleaddata}  handledatat={handledatat}  data={data} setdata={setdata}/>}/> 
        </Routes>
    </>
  )
}

export default App
