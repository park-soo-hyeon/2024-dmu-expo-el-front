import { useState } from "react"
import { Link } from "react-router-dom"

function CustomerSidebar (){
    const [isUser , setIsuser] = useState(true)
    const [selectedLink, setSelectedLink] = useState("Notice");

    // 링크를 클릭할 때 실행할 함수, 링크의 식별자를 상태로 설정
    const handleLinkClick = (linkName) => {
      setSelectedLink(linkName);
    };
  
    // 링크에 적용할 조건부 스타일을 반환하는 함수
    const getLinkStyle = (linkName) => {
      return `flex justify-center items-center mb-4 h-8 rounded-lg ${selectedLink === linkName ? 'bg-white' : 'hover:bg-white'}`;
    };
    return(
        <section className="w-[300px] miin-w-[300px] min-h-[600px] h-[calc(100vh-100px)] bg-[#e9e9e9] p-4 box-border flex flex-col items-center relative font-customFont">
          {isUser ? <h2 className="w-full mb-4 text-m font-normal text-left font-customFont-bold">환영합니다 {"홍길동"}님.</h2>: null}
          <div className="w-full *:text-gray-500">
            <div onClick={() => handleLinkClick("Notice")}><Link to={"/Notice"}><div className={getLinkStyle("Notice")} >공지사항</div></Link></div>
            <div onClick={() => handleLinkClick("Faq")}><Link to={"/Faq"}><div className={getLinkStyle("Faq")}>FAQ</div></Link></div>
            <div onClick={() => handleLinkClick("Ask")} className="mb-[36vh]">
              <Link to={"/Ask"}><div className={getLinkStyle("Ask")}><span onClick={() => {setIsuser(false)}} className="cursor-pointer">문의하기</span></div></Link>
            </div>
          </div>
          <div className="flex justify-center items-center mb-3">
            <div onClick={() => {setIsuser(false)}} className="inline-block bg-red-400 w-9 h-9 cursor-pointer "></div>
            <span onClick={() => {setIsuser(false)}} className="cursor-pointer">로그아웃</span>
          </div>
          <div className="w-60 h-60 mb-3 bg-cover bg-[url('./assets/sampleAD.jpg')] cursor-pointer relative">
            <button className="bg-transparent absolute top-0 right-0">X</button>
          </div>
        </section>
      )
  }
  
  export default CustomerSidebar
  