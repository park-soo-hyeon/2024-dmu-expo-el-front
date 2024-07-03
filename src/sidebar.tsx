import { useState } from "react"
function Sidebar (){
  const [isUser , setIsuser]  = useState(false)
    return(
      <section className="w-1/4 min-w-[300px] max-w-[475px] min-h-[600px] h-[calc(100vh-120px)] bg-side-bar p-4 box-border flex flex-col items-center relative font-customFont">
        <h2 className="w-full mb-4 text-m font-normal text-left font-customFont-bold">{isUser ?`환영합니다. ${"홍길동"}님` :"로그인이 필요합니다."}</h2>
        {isUser ?
        <div className="w-full">
          <div >{`${'홍길동'}님의 신체 측정 데이터 입니다`}</div>
          <div><mark>신체측정 영역</mark></div>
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
          <div className="text-center">
            <a href="#" className="mt-2 text-s text-gray-600">아이디 찾기</a>
            <span className="mt-2  text-xs"> | </span>
            <a href="#" className="mt-2 text-s text-gray-600  ">비밀번호 찾기</a>
            <span className="mt-2  text-xs"> | </span>
            <a href="#" className="mt-2 text-s text-gray-600">가입하기</a>
          </div>
          <button onClick={() => {setIsuser(true)}} type="submit" className="!mb-[36vh] w-full py-2 bg-black text-white rounded-xl">로그인</button>
        </form>
          }
        <div className=" w-full p-4 h-1/3 bg-contain relative box-border">
          <img alt="광고" className="w-full h-full bg-Main-AD cursor-pointer"/>
          <button className="bg-transparent absolute top-4 right-4">X</button>
        </div>
      </section>
    )
}
export default Sidebar