import { SetStateAction, useState } from "react"
import { Link } from "react-router-dom"

function CustomerSidebar (){
    const [selectedLink, setSelectedLink] = useState("Customer");
    const [closeAD , setCloseAD] = useState(false)

  
    // 링크에 적용할 조건부 스타일을 반환하는 함수
    const getLinkStyle = (linkName: string) => {
        return `flex justify-center items-center mb-4 h-8 rounded-lg ${selectedLink === linkName ? 'bg-white' : 'hover:bg-white'}`;

    };

    return(
        <section className={ "w-[300px] min-w-[300px] min-h-[600px] h-auto overflow-hidden bg-side-bar p-6 box-border flex flex-col items-center relative font-customFont"}>
          <div className="w-full *:text-gray-500">
              <div onClick={() => {setSelectedLink("Customer")}} ><Link to="/Customer"><div className={getLinkStyle("Customer")} >공지사항</div></Link></div>
              <div onClick={() => {setSelectedLink("Faq")}}><Link to="/Customer/Faq"><div className={getLinkStyle("Faq")}>FAQ</div></Link></div>
              <div onClick={() => {setSelectedLink("Ask")}} className="mb-[36vh]">
                <Link to="/Customer/Ask"><div className={getLinkStyle("Ask")}>문의하기</div></Link>
              </div>
          </div>
          <div className="flex justify-center items-center mb-3">
          </div>
          {closeAD ? 
          null
          :
          <div className="w-60 h-60 mb-3 bg-cover bg-Main-AD cursor-pointer fixed bottom-3">
            <button onClick={() => setCloseAD(true)} className="bg-transparent absolute top-3 right-3">X</button>
          </div>
          }
        </section>
      )
  }
  
  export default CustomerSidebar;
  