import { Link } from "react-router-dom"

function Header() {

    return (
      <header className="text-lg w-screen min-w-[960px] lg:min-w-0 h-[120px] bg-white p-4 box-border flex justify-between items-center">
        <Link to ="/" className="flex items-center">
          <img alt="Logo" className="h-16"/> {/* 로고 이미지 */}
          <span className="sr-only">메인 화면으로 이동</span>
        </Link>
        <nav>
          <ul className="flex space-x-[123px] text-lg mr-[107px] font-customFont">
            <li className="text-gray-700"><Link to="/">서비스소개</Link></li>
            <li className="text-gray-700"><Link to="/">다운로드</Link></li>
            <li className="text-gray-700"><Link to="/dash">대시보드</Link></li>
            <li className="text-gray-700"><Link to="/">마이페이지</Link></li>
          </ul>
        </nav>
      </header>
    )
  }
  
 export default Header
  
