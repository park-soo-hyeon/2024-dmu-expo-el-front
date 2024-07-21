import { Link, useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();
  const { pathname } = location;

<<<<<<< HEAD
<<<<<<< Updated upstream
    return (
      <header className="text-lg w-screen min-w-[1100px] xl:min-w-0 h-[100px] bg-white p-4 box-border flex justify-between items-center">
        <div className=" flex items-center *:font-customFont-bold "><a href="#">LOGO</a></div> {/* 로고 이미지 */}
        <nav>
          <ul className="flex space-x-[123px] text-lg mr-[107px] font-customFont">
            <li><a href="#">게임소개</a></li>
            <li><a href="#">대시보드</a></li>
            <li><a href="#">고객센터</a></li>
            <li><a onClick={Mypage}>
              <Link to="/Mypage">마이페이지</Link>
              </a>
            </li>
          </ul>
        </nav>
      </header>
    )
  }
  
export default Header
  
=======
=======
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
  const isIntroductionPage = pathname === "/Introduction";

  return (
    <header className={`text-lg w-screen min-w-[1100px] xl:min-w-0 h-[100px] p-4 pr-0 box-border flex justify-between items-center font-customFont ${isIntroductionPage ? 'absolute top-0 left-0 right-0 bg-transparent text-white z-10' : 'bg-white text-black'}`}>
      <div className="flex items-center font-customFont-bold">
<<<<<<< HEAD
        <Link to="/"><div className="ml-3">LOGO</div></Link>
=======
        <Link to="/">LOGO</Link>
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
      </div>
      <nav>
        <ul className="flex space-x-[123px] text-lg mr-[125px] font-customFont">
          <li><Link to="/Introduction">서비스소개</Link></li>
          <li><Link to="/Dash">대시보드</Link></li>
          <li><Link to="/Customer">고객센터</Link></li>
          <li><Link to="/Mypage">마이페이지</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
<<<<<<< HEAD
>>>>>>> Stashed changes
=======
>>>>>>> 7d27a4f0ff91b12c626d41ff8322291dc7e5360f
