import './Sec1.css'
import Orb from './Orb';
import ShinyText from './ShinyText';
import { useNavigate } from 'react-router-dom';

export default function Sec1(){
  const navigate = useNavigate()


  function Displaymymarket(){
    navigate('/myMarket')
  }
    return(
        <div className='Sec1'>
           <div className='Content'>
                 
            <h1>
                <ShinyText 
  text="WELCOME TO THE TECH NEST MARKETPLACE" 
  disabled={false} 
  speed={2} 
  className='custom-class' 
/>
            </h1>
            <div className='btns'>
                <button onClick={Displaymymarket}>Start Shoping</button>
                <button>Learn More</button>
            </div>
           </div>




           <div style={{ width: '100%', height: '100%', position: 'absolute'}}>
  <Orb
    hoverIntensity={0.5}
    rotateOnHover={true}
    hue={0}
    forceHoverState={false}
  />
</div>

        </div>



    )
}