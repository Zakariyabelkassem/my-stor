import './sec2.css'
import ShinyText from './ShinyText';

export default function Sec2(){
    return(
        <div className='sec2'>
            
            <h1>
                <ShinyText 
  text="GaMe ZoNe!" 
  disabled={false} 
  speed={1} 
  className='custom-class' 
/>
            </h1>

            <h1>
                <ShinyText 
  text="Gaming!" 
  disabled={false} 
  speed={1} 
  className='custom-class' 
/>
            </h1>


        </div>
    )
}