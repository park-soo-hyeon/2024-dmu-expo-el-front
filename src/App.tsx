import Header from './header'
import Mypage from './component/Mypage'
import Maincontent from './maincontents'
import Sidebar from './sidebar'
<<<<<<< HEAD
<<<<<<< Updated upstream
import { Routes, Route, Link } from 'react-router-dom'
=======
=======
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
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
<<<<<<< HEAD
import Id2 from './component/Id2'



>>>>>>> Stashed changes
=======



>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f

function App() {
  const location = useLocation();
  const { pathname } = location;

  const isIntroductionPage = pathname === "/Introduction";

  return (
    <>
<<<<<<< HEAD
<<<<<<< Updated upstream
      <Header/>
      <div className='flex flex-row'>
        <Sidebar/>
        <Maincontent/>
=======
=======
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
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
<<<<<<< HEAD
          <Route path="/Id2" element={<Id2 />} />
=======
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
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
<<<<<<< HEAD
>>>>>>> Stashed changes
=======
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
      </div>
    </>
  );
}


export default App
