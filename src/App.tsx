import Header from './header'
import Mypage from './component/Mypage'
import Maincontent from './maincontents'
import Sidebar from './sidebar'
import { Routes, Route } from 'react-router-dom'
import Dash from './component/dashBoard/dash'
import Game from './component/Game'
import Customer from './component/Customer'
import Id from './component/Id'
import Pw from './component/Pw'
import New from './component/New'
import CustomerSidebar from './CustomerSidebar'
import Ask from './component/Ask'



function App() {
  return (
    <>
      <Header/>
      <div className='flex flex-row'>
        <CustomerSidebar/>
        <Routes>
          <Route path="/Sidebar/:sidebarId" element = {<Sidebar />} />
          <Route path="/" element = {<Maincontent/>} />
          <Route path="/Id" element = {<Id/>} />
          <Route path="/Pw" element = {<Pw/>} />
          <Route path="/New" element = {<New/>} />
          <Route path="/game" element = {<Game />} />
          <Route path="/Dash" element = {<Dash/>} />
          <Route path="/Customer" element = {<Customer/>} />
          <Route path="/Mypage" element = {<Mypage/>} />
          <Route path='/Ask' element = {<Ask/>} />
        </Routes>
      </div>

      
    </>

  )
}

export default App
