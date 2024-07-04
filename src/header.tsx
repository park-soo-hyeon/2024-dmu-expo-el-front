import { Link } from "react-router-dom"
import Mypage from "./Mypage"

function Header() {

    return (
      <header className="text-lg w-screen min-w-[960px] lg:min-w-0 h-[120px] bg-white p-4 box-border flex justify-between items-center">
        <a href="/" className="flex items-center">
          <img alt="Logo" className="h-16"/> {/* 로고 이미지 */}
          <span className="sr-only">메인 화면으로 이동</span>
        </a>
        <nav>
          <ul className="flex space-x-[123px] text-lg mr-[107px] font-customFont">
            <li><a href="#" className="text-gray-700">서비스소개</a></li>
            <li><a href="#" className="text-gray-700">다운로드</a></li>
            <li><a href="#" className="text-gray-700">재활정보</a></li>
            <li><a onClick={Mypage} className="text-gray-700">
              <Link to="/Mypage">마이페이지</Link>
              </a></li>
          </ul>
        </nav>
      </header>
    )
  }
  
export default Header
  
