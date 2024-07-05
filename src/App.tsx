import Mypage from './Mypage'
import Header from './header'
import Maincontent from './pages/maincontents'
import Sidebar from './sidebar'
import { Routes, Route, Link } from 'react-router-dom'

function App() {
  return (
    <>
      <Header/>
      <div className='flex flex-row'>
        <Sidebar/>
        <Maincontent/>
      </div>

      
    </>

  )
}

export default App
