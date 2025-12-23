import React from 'react'
import {Footer,Header,Card} from './Components'
import AllRoutes from './Routes/AllRoutes'
import { Movielist } from './Pages'

const App = () => {
  return (
    <div>
    <Header />
    <div className="content-below-navbar" style={{ paddingTop: '70px' }}>
  <AllRoutes />
  
</div>

   
    
    <Footer />
    </div>
    
  )
}

export default App
