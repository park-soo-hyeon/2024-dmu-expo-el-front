import { useState } from "react"
import { Link } from "react-router-dom"
import BodySet from "./component/dashBoard/components/BodySet"
import SignUpModal from "./component/SignUp"

function Sidebar (){
  const [isUser , setIsuser]  = useState(false)
  const [closeAD , setCloseAD] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

    return(
      <section className="w-[300px] min-w-[300px] min-h-[600px] h-auto overflow-hidden bg-side-bar p-4 box-border flex flex-col items-center relative font-customFont">
        <h2 className="w-full mb-4 text-m font-normal text-left font-customFont-bold">{isUser ?`환영합니다. ${"홍길동"}님` :"로그인이 필요합니다."}</h2>
        {isUser ?
        <div className="relative left-[-17px]">
          <div><BodySet /></div>
          <div className="flex justify-center items-center"><div onClick={() => {setIsuser(false)}} className="inline-block bg-Main-page w-9 h-9 cursor-pointer "></div><span onClick={() => {setIsuser(false)}} className="cursor-pointer">로그아웃</span></div>
        </div>
        :<form className="w-full space-y-4">
          <div className="flex flex-col space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="id" className="w-1/3 text-s">아이디</label>
              <input type="text" id="id" className="w-2/3 px-2 py-1 border border-gray-300 rounded-xl"/>
            </div>
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="w-1/3 text-s">비밀번호</label>
              <input type="password" id="password" className="w-2/3 px-2 py-1 border border-gray-300 rounded-xl"/>
            </div>
          </div>
          <div className="text-center *:text-sm text-gray-400">
            <Link to = "/Id">아이디 찾기</Link>
            <span > | </span>
            <Link to = "/Pw">비밀번호 찾기</Link>
            <span > | </span>
            <a onClick={openModal} className="cursor-pointer">가입하기</a>
          </div>
          <button onClick={() => {setIsuser(true)}} type="submit" className="!mb-[36vh] w-full py-2 bg-black text-white rounded-xl">로그인</button>
        </form>
        }

        {closeAD ? 
          null
          :
          <div className="w-60 h-60 mb-3 bg-cover bg-Main-AD cursor-pointer fixed bottom-3">
            <button onClick={() => setCloseAD(true)} className="bg-transparent absolute top-3 right-3">X</button>
          </div>
        }

        <SignUpModal isOpen={isModalOpen} onClose={closeModal}/>

      </section>
    )
}

export default Sidebar