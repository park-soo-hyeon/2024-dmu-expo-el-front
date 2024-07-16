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
import Faq from './component/Faq'
import MypageSidebar from './MypageSidebar'
import Infochange from './component/Infochange'
import AccountMan from './component/AccountMan'
import AccountMan_q from './component/AccountMan_q'



function App() {
  return (
    <>
      <Header/>
      <div className='flex flex-row'>
        <Routes>
          <Route path="/Customer/*" element = {<CustomerSidebar />} />
          <Route path='/Mypage/*' element = {<MypageSidebar />} />

          <Route path="/*" element = {<Sidebar />} />
        </Routes>
        <Routes>
          <Route path="/" element = {<Maincontent/>} />
          <Route path="/Id" element = {<Id/>} />
          <Route path="/Pw" element = {<Pw/>} />
          <Route path="/New" element = {<New/>} />
          <Route path="/game" element = {<Game />} />
          <Route path="/Dash" element = {<Dash/>} />
          <Route path="/Customer" element = {<Customer/>} />
          <Route path="/Customer/Faq" element = {<Faq />} />
          <Route path="/Customer/Ask" element = {<Ask />} />
          <Route path="/Mypage" element = {<Mypage/>} />
          <Route path="/Mypage/Infochange" element = {<Infochange/>} />
          <Route path="/Mypage/AccountMan" element = {<AccountMan/>} />
          <Route path="/Mypage/AccountMan_q" element = {<AccountMan_q/>} />
        </Routes>
      </div>
      
    </>

  )
}

export default App
