
import React from 'react'
import QRCodeCard from './Components/QRCodeCard';
import {BrowserRouter as Router , Routes, Route} from 'react-router-dom';


const App =()=>{
  
  return(
    <div>
        <Router>
        <Routes>
         
         <Route path='/QRCodeCard' element={<QRCodeCard/>}/>     
        </Routes>
       </Router>
    </div>
  )
}
export default App ;