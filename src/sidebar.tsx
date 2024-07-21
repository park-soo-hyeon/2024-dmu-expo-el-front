
import { useState } from "react"
function Sidebar (){
  const [isUser , setIsuser]  = useState(false)
<<<<<<< Updated upstream
=======
  const [closeAD , setCloseAD] = useState(false)

>>>>>>> Stashed changes
    return(
      <section className="w-1/4 min-w-[300px] max-w-[475px] min-h-[600px] h-[calc(100vh-100px)] bg-side-bar p-4 box-border flex flex-col items-center relative font-customFont">
        <h2 className="w-full mb-4 text-m font-normal text-left font-customFont-bold">{isUser ?`환영합니다. ${"홍길동"}님` :"로그인이 필요합니다."}</h2>
        {isUser ?
        <div className="w-full">
<<<<<<< Updated upstream
          <div >{`${'홍길동'}님의 신체 측정 데이터 입니다`}</div>
          <div><mark>신체측정 영역</mark></div>
          <div className="flex justify-center items-center"><div onClick={() => {setIsuser(false)}} className="inline-block bg-Main-page w-9 h-9 cursor-pointer "></div><span onClick={() => {setIsuser(false)}} className="cursor-pointer">로그아웃</span></div>
=======
          <div className="relative left-[-65px]"><BodySet /></div> {/* absolute 위치와 left 속성 추가 */}
          <div className="flex justify-center items-center">
            <div onClick={() => {setIsuser(false)}} className="inline-block bg-Logout bg-contain w-9 h-9 cursor-pointer "></div>
            <span onClick={() => {setIsuser(false)}} className="cursor-pointer">로그아웃</span>
          </div>
>>>>>>> Stashed changes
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
            <a href="#" >아이디 찾기</a>
            <span > | </span>
            <a href="#">비밀번호 찾기</a>
            <span > | </span>
            <a href="#">가입하기</a>
          </div>
          <button onClick={() => {setIsuser(true)}} type="submit" className="!mb-[36vh] w-full py-2 bg-black text-white rounded-xl">로그인</button>
        </form>
        }
<<<<<<< Updated upstream
        <div className="w-60 h-60 bg-cover bg-Main-AD cursor-pointer relative">
          <button className="bg-transparent absolute top-0 right-0">X</button>
        </div>
=======

        {closeAD ? 
          null
          :
          <div className="w-60 h-60 mb-3 bg-cover bg-Main-AD cursor-pointer relative">
            <button onClick={() => setCloseAD(true)} className="bg-transparent absolute top-3 right-3">X</button>
          </div>
        }
>>>>>>> Stashed changes
      </section>
    );
}
export default Sidebar
