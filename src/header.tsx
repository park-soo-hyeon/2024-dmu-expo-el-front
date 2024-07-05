import { Link } from "react-router-dom"
import Mypage from "./Mypage"

function Header() {

    return (
      <header className="text-lg w-screen min-w-[1100px] xl:min-w-0 h-[100px] bg-white p-4 box-border flex justify-between items-center">
        <div className=" flex items-center *:font-customFont-bold "><a href="#">LOGO</a></div> {/* 로고 이미지 */}
        <nav>
          <ul className="flex space-x-[123px] text-lg mr-[107px] font-customFont">
<<<<<<< HEAD
            <li><a href="#">게임소개</a></li>
            <li><a href="#">대시보드</a></li>
            <li><a href="#">고객센터</a></li>
            <li><a href="#">마이페이지</a></li>
=======
            <li><a href="#" className="text-gray-700">서비스소개</a></li>
            <li><a href="#" className="text-gray-700">다운로드</a></li>
            <li><a href="#" className="text-gray-700">재활정보</a></li>
            <li><a onClick={Mypage} className="text-gray-700">
              <Link to="/Mypage">마이페이지</Link>
              </a></li>
>>>>>>> 5678f4ba16106eba570ff5d334fdde3eaf9bb9aa
          </ul>
        </nav>
      </header>
    )
  }
  
export default Header
  
