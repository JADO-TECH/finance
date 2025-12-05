import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './components/Dashboard'
import Analytics from './components/Analytics'
import Transactions from './components/Transactions'
import Settings from './components/Settings'
import FinanceAuthSystem from "../src/components/FinanceAuthSystem"
import CategoryManager from './components/CategoryManager'

function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route index element={<FinanceAuthSystem/>}/>
          <Route path='/login' element={<FinanceAuthSystem/>}/>
        <Route path='/' element={<Layout />}>
      
          <Route index element={<Dashboard />} />
          <Route path='dashboard' element={<Dashboard/>}/>
          <Route path='analytics' element={<Analytics />} />
          <Route path='transactions' element={<Transactions />} />
          <Route path='settings' element={<Settings />} />
          <Route path='category' element={<CategoryManager/>}/>
          
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App