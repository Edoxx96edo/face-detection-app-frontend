import React from 'react';
import Tilt from 'react-parallax-tilt';
import './logo.css';
import brain from'./brain.png'
const Logo = () =>{
    return(
        <div  className='ma4 mt4  logo' >
            <Tilt style={{width:'100px',
                    height: '100px',
                    display:'flex',
                    justifyContent:'center',}}
                    className=' Tilt pa3 br2 shadow-3'
                    perspective={650}>
                    <div><img src={brain} alt='logo'></img></div>
                </Tilt>
        </div>
            
        
    )
}





export default Logo