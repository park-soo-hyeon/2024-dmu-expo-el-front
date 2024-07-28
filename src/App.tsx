import Header from './header'
import Mypage from './component/Mypage'
import Maincontent from './maincontents'
import Sidebar from './sidebar'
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
import Pw2 from './component/Pw2'
import { useState } from 'react'
import { createContext } from 'react'

export const MyContext = createContext();


function App() {
  const location = useLocation();
  const { pathname } = location;
  const [isUser ,setIsUser] = useState(false);
  const [userInfo, setUserInfo] = useState<any>(null);

  const fetchUserInfo = async (memberId) => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_KEY}/api/${memberId}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      setUserInfo(data);
      console.log("User Info:", data);
    } catch (error) {
      console.error("Error fetching user info:", error);
      alert("회원 정보를 가져오는 중 오류가 발생했습니다.");
    }
  };

  const HandleIsUser = (data) =>{
    setIsUser(data)
  }

  const isIntroductionPage = pathname === "/Introduction";

  return (
    <>
    <MyContext.Provider value={{userInfo, fetchUserInfo}}>
      <Header Data={isUser} />
      <div className={`flex flex-row min-h-[calc(100vh-100px)] ${isIntroductionPage ? 'h-screen' : 'h-auto'}`}>
        {!isIntroductionPage && (
          <Routes>
            <Route path="/Customer/*" element={<CustomerSidebar />} />
            <Route path='/Mypage/*' element={<MypageSidebar />} />
            <Route path="/*" element={<Sidebar HandleIsUser={HandleIsUser} />} />
          </Routes>
        )}
        <Routes>
          <Route path="/" element={<Maincontent />} />
          <Route path="/Id" element={<Id />} />
          <Route path='/Id2' element={<Id2/>} />
          <Route path="/Pw" element={<Pw />} />
          <Route path="/Pw2" element={<Pw2/>} />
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
      </div>
    </MyContext.Provider>
    </>
  );
}


export default App;