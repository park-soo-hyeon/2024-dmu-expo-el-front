import { useState ,useEffect } from "react"

function DashboardCheckBox (){
    const [selectedLink, setSelectedLink] = useState(null);
    const [listdata , setListdata] = useState({})
    const [selectData , setSelectData] = useState([])
    const [closeAD , setCloseAD] = useState(false);
    const memberId = sessionStorage.getItem("userId")
    
    useEffect(() => {
        fetchScores();
    }, []);

    useEffect(() => {
        const fetchData = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${memberId}/${selectedLink}`, { method: 'GET' });
            if (!response.ok) {
                throw new Error('데이터를 가져오는데 실패했습니다.');
            }
            const result = await response.json();
            console.log(result)
        } catch (error) {
            console.error('점수를 가져오는 중 오류 발생:', error);
        }
    } 
    if (selectedLink) {
            fetchData(); // selectedLink가 변경된 후 fetch 요청 실행
        }
    },[selectedLink])


    const fetchScores = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${memberId}`, { method: 'GET' });
            if (!response.ok) {
                throw new Error('데이터를 가져오는데 실패했습니다.');
            }
            const result = await response.json();
            const test = [...result.cycle]
            setSelectData(test)
        } catch (error) {
            console.error('점수를 가져오는 중 오류 발생:', error);
        }
    };



    // 셀렉트 박스의 옵션 변경 시 호출되는 함수
    const handleSelectChange = async  (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedLink(event.target.value);
    };

    // 새로고침 함수
    const handleRefresh = () => {
        window.location.reload(); // 페이지 새로고침
    };

    return(
        <section>
            
            <div className="w-full text-gray-500">
                {/* 제목 추가 */}
                <div className="text-md font-bold m-1 text-left">이전 게임 플레이 기록 보기</div>

                <div>
                    {/* 셀렉트 박스 */}
                    <select 
                        value={selectedLink}
                        onChange={(event) => handleSelectChange(event)}
                        className="h-8 rounded-lg bg-white text-gray-500 mb-4 pl-2 text-center">{
                            selectData.map((item ,index) => {
                              return  (<option value={item}>{item}</option>)
                            })
                        }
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
            
        </section>
    )
}

export default DashboardCheckBox;