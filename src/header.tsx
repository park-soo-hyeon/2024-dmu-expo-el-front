import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Header({ Data }) {
  const navigate = useNavigate()
  const location = useLocation();
  const { pathname } = location;
  const [modalOpen , setModalOpen] = useState(false)

  const isIntroductionPage = pathname === "/Introduction";

  const HandleModalClose = () => {
    setModalOpen(false)
    navigate("/")
  }
  const ClickDashboard = () => {
    if(location.pathname == "/Dash"){
      window.location.reload()
    }
  }

  return (
    <header className={`text-lg w-screen min-w-[1100px] xl:min-w-0 h-[100px] p-4 pr-0 box-border flex justify-between items-center font-customFont ${isIntroductionPage ? 'absolute top-0 left-0 right-0 bg-transparent text-white z-10' : 'bg-white text-black'}`}>
      <div className="flex items-center font-customFont-bold">
        <Link to="/" ><div className={`w-36 h-10 ${isIntroductionPage ? null : "bg-LOGO" } bg-auto`}>{`${isIntroductionPage ? "홈으로" : null}`}</div></Link>
      </div>
      <nav>
        <ul className="flex space-x-[123px] text-lg mr-[125px] font-customFont">
          <li><Link to="/Introduction">서비스소개</Link></li>
          <li>{Data ? <Link to="/Dash" onClick={ClickDashboard}>대시보드</Link> : <span className="cursor-pointer" onClick={() => setModalOpen(true)}>대시보드</span>}</li>
          <li><Link to="/Customer">고객센터</Link></li>
          <li>{Data ? <Link to="/Mypage">마이페이지</Link> : <span className="cursor-pointer" onClick={() => setModalOpen(true)}>마이페이지</span>}</li>
        </ul>
      </nav>
      {modalOpen ? 
        <div className="w-[99vw] h-[99vh] absolute z-10">
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 ">
              <div className="bg-gray-200 p-10 shadow-lg rounded-lg w-1/4">
                <div className="mb-10 text-lg font-semibold text-gray-700 text-center">로그인후 이용해주세요!</div>
                <div className="flex justify-center">
                    <button 
                        className="bg-black text-white px-6 py-3 rounded-md hover:bg-blue-700 transition duration-200"
                        onClick={HandleModalClose}
                    >
                        확인
                    </button>
                </div>
              </div>
            </div>
        </div>
          :
      null}
    </header>

  );
}

export default Header;
