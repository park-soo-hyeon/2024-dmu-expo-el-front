import Mypage from './Mypage'
import Header from './header'
import Maincontent from './pages/maincontents'
import Sidebar from './sidebar'
<<<<<<< Updated upstream
import { Routes, Route, Link } from 'react-router-dom'
=======
import { Routes, Route, useLocation } from 'react-router-dom'
import Dash from './component/dashBoard/dash'
import Introduction from './component/Introduction'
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
import Id2 from './component/Id2'



>>>>>>> Stashed changes

function App() {
  return (
    <>
<<<<<<< Updated upstream
      <Header/>
      <div className='flex flex-row'>
        <Sidebar/>
        <Maincontent/>
=======
      <Header />
      <div className={`flex flex-row ${isIntroductionPage ? 'h-screen' : ''}`}>
        {!isIntroductionPage && (
          <Routes>
            <Route path="/Customer/*" element={<CustomerSidebar />} />
            <Route path='/Mypage/*' element={<MypageSidebar />} />
            <Route path="/*" element={<Sidebar />} />
          </Routes>
        )}
        <Routes>
          <Route path="/" element={<Maincontent />} />
          <Route path="/Id" element={<Id />} />
          <Route path="/Id2" element={<Id2 />} />
          <Route path="/Pw" element={<Pw />} />
          <Route path="/New" element={<New />} />
          <Route path="/Dash" element={<Dash />} />
          <Route path="/Customer" element={<Customer />} />
          <Route path="/Customer/Faq" element={<Faq />} />
          <Route path="/Customer/Ask" element={<Ask />} />
          <Route path="/Mypage" element={<Mypage />} />
          <Route path="/Mypage/Infochange" element={<Infochange />} />
          <Route path="/Mypage/AccountMan" element={<AccountMan />} />
          <Route path="/Mypage/AccountMan_q" element={<AccountMan_q />} />
          <Route path="/Introduction" element={<Introduction />} />
        </Routes>
>>>>>>> Stashed changes
      </div>

      
    </>

  )
}

export default App
