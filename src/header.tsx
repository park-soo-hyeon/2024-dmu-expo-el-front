import { Link } from "react-router-dom"


function Header() {

    return (
      <header className="text-lg w-screen min-w-[1100px] xl:min-w-0 h-[100px] bg-white p-4 pr-0 box-border flex justify-between items-center font-customFont">
        <div className=" flex items-center *:font-customFont-bold "><Link to = "/">LOGO</Link></div> {/* 로고 이미지 */}
        <nav>
          <ul className="flex space-x-[123px] text-lg mr-[125px] font-customFont">
            <li><Link to = "/Game">게임소개</Link></li>
            <li><Link to = "/Dash">대시보드</Link></li>
            <li><Link to = "/Customer">고객센터</Link></li>
            <li><Link to="/Mypage">마이페이지</Link></li>
          </ul>
        </nav>
      </header>
    )
  }
  
export default Header
  
