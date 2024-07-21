<<<<<<< Updated upstream:Faq.tsx

function Faq() {
    const X = ["팀워크 시작은 어떻게 하나요?", "게임을 시작하는 방법은 무엇인가요?", "재빠른 정보는 어떻게 제공됩니까?"]
    const Y = ["재활근거","재활치료 효과","개인 정보보호"]
  return (
    <div className="flex-1 min-w-[1100px] xl:min-w-0 px-60 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-2 text-center">무엇을 도와드릴까요?</h1>
      <p className="mb-6 text-center">자주 듣는 질문들을 확인해보세요!</p>
      <div className="flex items-center w-full mb-1 relative flex-col">
        <input
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent p-2 pl-24 h-12 rounded-lg bg-transparent"
          placeholder="궁금한 점을 검색해보세요."
          type="text"
        />
        <div className=" w-8 h-8 bg-[url('./assets/search-1.png')] bg-cover absolute left-6 top-2"></div>
        <div className="text-black w-full mt-1 mb-4">{
            Y.map((y, index) => (
                <div className=" inline-block cursor-pointer bg-gray-400 mr-5 px-3 rounded-xl" key={index}>{y}</div>
            ))}
            <span className=""></span>
        </div>
      </div>
      <div className="w-full">
        <div className="divide-y divide-gray-300 w-full relative">
          {X.map((x, index) => (
            <div key={index} className="p-4 bg-gray-100 hover:bg-gray-200 rounded-md transition duration-300 my-6 last:mb-0">
              <span className="mr-3">Q</span>{x}
            </div>
          ))}
        </div>
        <div className="text-right mt-2">
            <span className="text-black cursor-pointer">
                자주 듣는 질문 전체보기
            </span>
        </div>
      </div>
    </div>
  );
}

export default Faq;
=======

function Faq() {
    const X = ["팀워크 시작은 어떻게 하나요?", "게임을 시작하는 방법은 무엇인가요?", "재빠른 정보는 어떻게 제공됩니까?"];
    const Y = ["재활근거","재활치료 효과","개인 정보보호"];
  return (
    <div className="flex-1 min-w-[1100px] xl:min-w-0 px-60 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-2 text-center">무엇을 도와드릴까요?</h1>
      <p className="mb-6 text-center">자주 듣는 질문들을 확인해보세요!</p>
      <div className="flex items-center w-full mb-1 relative flex-col">
        <input
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent p-2 pl-24 h-12 rounded-lg bg-transparent"
          placeholder="궁금한 점을 검색해보세요."
          type="text"
        />
        <div className=" w-8 h-8 bg-Search bg-cover absolute left-6 top-2"></div>
        <div className="text-black w-full mt-1 mb-4">{
            Y.map((y, index) => (
                <div className=" inline-block cursor-pointer bg-gray-400 mr-5 px-3 rounded-xl" key={index}>{y}</div>
            ))}
            <span className=""></span>
        </div>
      </div>
      <div className="w-full">
        <div className="divide-y divide-gray-300 w-full relative">
          {X.map((x, index) => (
            <div key={index} className="p-4 bg-gray-100 hover:bg-gray-200 rounded-md transition duration-300 my-6 last:mb-0">
              <span className="mr-3">Q</span>{x}
            </div>
          ))}
        </div>
        <div className="text-right mt-2">
            <span className="text-black cursor-pointer">
                자주 듣는 질문 전체보기
            </span>
        </div>
      </div>
    </div>
  )
}

export default Faq;
>>>>>>> Stashed changes:src/component/Faq.tsx
