import { SetStateAction, useState } from "react"
import { Link } from "react-router-dom"

function DashbordSidebar (){
    const [selectedLink, setSelectedLink] = useState("Dashbord");
    const [closeAD , setCloseAD] = useState(false);

    // 링크에 적용할 조건부 스타일을 반환하는 함수
    const getLinkStyle = (linkName: string) => {
        return `flex justify-center items-center mb-4 h-8 rounded-lg ${selectedLink === linkName ? 'bg-white' : 'hover:bg-white'}`;
    };

    // 셀렉트 박스의 옵션 변경 시 호출되는 함수
    const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedLink(event.target.value);
    };

    // 새로고침 함수
    const handleRefresh = () => {
        window.location.reload(); // 페이지 새로고침
    };

    return(
        <section className={ "w-[300px] min-w-[300px] min-h-[600px] h-auto overflow-hidden bg-side-bar p-6 box-border flex flex-col items-center relative font-customFont"}>
            
            <div className="w-full text-gray-500">
                {/* 제목 추가 */}
                <div className="text-md font-bold m-1 text-left">이전 게임 플레이 기록 보기</div>

                <div>
                    {/* 셀렉트 박스 */}
                    <select 
                        value={selectedLink} 
                        onChange={handleSelectChange} 
                        className="w-full h-8 rounded-lg bg-white text-gray-500 mb-4 pl-2 text-center">
                        <option value="content1">1-1</option>
                        <option value="content2">1-2</option>
                        <option value="content3">1-3</option>
                    </select>
                </div>
            </div>

            {/* 새로고침 버튼 */}
            <button 
                onClick={handleRefresh} 
                className="mt-4 px-3 py-1 bg-black text-white rounded-lg text-sm hover:bg-gray-700 transition duration-300">
                새로고침
            </button>
            
            <div className="flex justify-center items-center mb-3"></div>
            
            {/* 광고 섹션 */}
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

export default DashbordSidebar;