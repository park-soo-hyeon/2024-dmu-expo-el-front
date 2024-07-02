
function Sidebar (){
    return(
      <section className="w-1/5 min-w-[240px] max-w-80 min-h-[600px] h-[calc(100vh-120px)] bg-side-bar p-4 box-border flex flex-col items-center relative font-customFont">
        <h2 className="w-full mb-4 text-sm font-normal text-left font-customFont-bold">로그인이 필요합니다.</h2>
        <form className="w-full space-y-4">
          <div className="flex flex-col space-y-2">
            <div className="flex justify-between items-center">
              <label htmlFor="id" className="w-1/3 text-sm">아이디</label>
              <input type="text" id="id" className="w-2/3 px-2 py-1 border border-gray-300 rounded-xl"/>
            </div>
            <div className="flex justify-between items-center">
              <label htmlFor="password" className="w-1/3 text-sm">비밀번호</label>
              <input type="password" id="password" className="w-2/3 px-2 py-1 border border-gray-300 rounded-xl"/>
            </div>
          </div>
          <div className="text-center">
            <a href="#" className="mt-2 text-xs text-gray-600">아이디 찾기</a>
            <span className="mt-2  text-xs"> | </span>
            <a href="#" className="mt-2 text-xs text-gray-600  ">비밀번호 찾기</a>
            <span className="mt-2  text-xs"> | </span>
            <a href="#" className="mt-2 text-xs text-gray-600">가입하기</a>
          </div>
          <button type="submit" className="w-full py-2 bg-black text-white rounded-xl">로그인</button>
        </form>
        <div className=" w-full p-4 h-1/3 bg-contain absolute bottom-10 box-border">
          <img alt="광고" className="w-full h-full bg-Main-AD"/>
          <button className="bg-transparent absolute top-4 right-4">X</button>
        </div>
      </section>
    )
}
export default Sidebar