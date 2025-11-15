import { HashRouter , Routes, Route } from 'react-router-dom'

import Index from './pages/Index.jsx'
import Signin from './pages/Signin.jsx'
import Signup from './pages/Signup.jsx'

function App() {
  

  return (
    
    <HashRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </HashRouter>
    // <Index />
    
  )
}

export default App
