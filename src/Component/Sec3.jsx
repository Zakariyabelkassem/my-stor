
import './sec3.css'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardActionArea from '@mui/material/CardActionArea';
import CardActions from '@mui/material/CardActions';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';


export default function Sec3({ mydata , handleaddata , handledatat, handledata}){

  
  const navig = useNavigate()
  
useEffect(()=>{
  handleaddata(mydata)
},[])

  function clickme(d){
    handledatat(d)
    navig('/myproduct')
  }

let displaydata = mydata.map((d)=>{
  return(
  <Card sx={{ width:"270px" , background:"rgb(219, 219, 219)" ,filter: "drop-shadow(1px 1px 5px white)" }}>
      <CardActionArea>
        <CardMedia
          component="img"
          height="200"
          image={d.img}
          alt="green iguana"
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div">
          {d.name}
          </Typography>
          <Typography variant="h3" sx={{ color: 'text.secondary' }}>
            {"$"  + d.price}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <Button onClick={()=> handledata(d)} size="small" color="black">
            BUY!
        </Button>
          <Button onClick={()=> clickme(d)} size="small" color="black">
            Learn More!
        </Button>
      </CardActions>
    </Card>

  )
})

    return(
        <div id='cards'>
              
          {displaydata}  
        </div>
    )
}