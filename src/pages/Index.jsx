import React from 'react'

import Navbar from '../components/indexComponents/Navbar.jsx'
import Firstrow from '../components/indexComponents/Firstrow.jsx'
import Secondrow from '../components/indexComponents/Secondrow.jsx'  
import Thirdrow from '../components/indexComponents/Thirdrow.jsx'
import Fourthrow from '../components/indexComponents/Fourthrow.jsx'



const Index = () => {
  return (
    <>
        <Navbar/>
        <Firstrow/>
        <Secondrow/>
        <Thirdrow/>
        <Fourthrow/>
    </>
  )
}

export default Index