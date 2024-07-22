import { useState } from "react";


const Faq: React.FC = () => {
    const [ showFaq , setShowFaq ] = useState<object>({})

    const X = [
      {F : "팀워크 시작은 어떻게 하나요?",
       Q :"팀워크 시작하려면 친구부터 구해야합니다."
      },
      {F : "게임을 시작하는 방법은 무엇인가요?",
       Q : "게임을 시작하려면 우선 게임을 다운받아야합니다."
      },
      {F : "재빠른 정보는 어떻게 제공됩니까?",
       Q : "저희의 EL의 기술력으로 가능합니다."
      } ,
      {F : "재활점수는 어떻게 계산되나요?",
       Q : "게임 마다 다르지만 주로 움직임의 정도 포인트 획득의 정도 손동작의 정밀도 등 의 여러가지 것들로 점수를 판단하여 데이터를 보내줍니다."
      }];
    const Y = ["재활근거","재활치료 효과","개인 정보보호"];
    const toggleItem = (index : number) =>  {
      setShowFaq((prev : []) => ({
        ...prev,
        [index]: !prev[index],
      }));
    }
  return (
    <div className="flex-1 flex flex-col items-center min-w-[1100px] xl:min-w-0 px-72 pt-28 pb-40 bg-neutral-100">
      <h1 className="text-2xl font-bold mb-2 text-center">무엇을 도와드릴까요?</h1>
      <p className="mb-8 text-center">자주 듣는 질문들을 확인해보세요!</p>
      <div className="flex items-center w-full mb-1 relative flex-col">
        <input
          className="w-full border border-black focus:ring-2 focus:ring-blue-500 focus:border-transparent p-2 pl-24 h-12 rounded-lg bg-transparent"
          placeholder="궁금한 점을 검색해보세요."
          type="text"
        />
        <div className=" w-8 h-8 bg-Search bg-cover absolute left-6 top-2"></div>
        <div className="text-black w-full mt-3 mb-8">{
            Y.map((items, index) => (
                <div className=" inline-block cursor-pointer bg-gray-300 mr-6 px-3 rounded-xl" key={index}>{items}</div>
            ))}
            <span className=""></span>
        </div>
      </div>
      <div className="w-full">
        <div className="divide-y divide-gray-300 w-full relative">
          {X.map((items, index : number) => (
            <div key={index} className="p-4 bg-gray-300 focus:bg-gray-400 rounded-md my-6 cursor-pointer first:mt-0" onClick={() =>toggleItem(index)}>
              <span className="mr-3">Q</span>{items.F}<span className="float-right">{showFaq[index] ? "▲" : "▼"}</span>
              <div className={showFaq[index] ? "block pl-6" : "hidden pl-6"}>{items.Q}</div>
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
