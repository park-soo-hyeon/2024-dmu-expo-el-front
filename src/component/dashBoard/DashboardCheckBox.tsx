import { useState, useEffect } from "react";

function DashboardCheckBox({ setAverageData, setSelectDATA }) {
    const [selectedLink, setSelectedLink] = useState<string | null>(null);
    const [selectData, setSelectData] = useState<string[]>([]);
    const memberId = sessionStorage.getItem("userId");

    useEffect(() => {
        fetchScores();
    }, []);

    useEffect(() => {
        if (selectedLink) {
            fetchData();
            fetchAveData();
        }
    }, [selectedLink]);

    const fetchScores = async () => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${memberId}`, { method: 'GET' });
            if (!response.ok) {
                throw new Error('데이터를 가져오는데 실패했습니다.');
            }
            const result = await response.json();
            setSelectData(result.cycle);
        } catch (error) {
            console.error('점수를 가져오는 중 오류 발생:', error);
        }
    };

    const fetchData = async () => {
        if (!selectedLink) return;

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${memberId}/${selectedLink}`, { method: 'GET' });
            if (!response.ok) {
                throw new Error('PMData를 가져오는 중 오류 발생했습니다.');
            }
            const result = await response.json();
            setSelectDATA(selectedLink);
            console.log('PMData:', result);
        } catch (error) {
            console.error('점수를 가져오는 중 오류 발생:', error);
        }
    };

    const fetchAveData = async () => {
        if (!selectedLink) return;

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/average-scores/${memberId}/${selectedLink}`, { method: 'GET' });
            if (!response.ok) {
                throw new Error('average-scores를 가져오는 중 오류 발생했습니다.');
            }
            const average = await response.json();
            console.log('average-scores:', average);
            setAverageData(average); // 부모 컴포넌트에 데이터 전달
        } catch (error) {
            console.error('점수를 가져오는 중 오류 발생:', error);
        }
    };

    const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const value = event.target.value || null; // value가 없을 경우 null로 설정
        setSelectedLink(value); // selectedLink 업데이트
        sessionStorage.setItem('selectedComboValue', value || ''); // null일 경우 빈 문자열로 설정
    };

    const handleRefresh = () => {
        window.location.reload(); // 페이지 새로고침
    };

    return (
        <section>
            <div className="flex items-center justify-center text-gray-500">
                <div className="flex items-center space-x-2">
                    <div className="text-md font-bold text-left">이전 게임 플레이 기록 보기</div>
                    <select
                        value={selectedLink || ""}
                        onChange={handleSelectChange}
                        className="h-8 rounded-lg bg-white text-gray-500 pl-2 text-center">
                        <option value="" disabled>선택하세요</option>
                        {selectData.map((item, index) => (
                            <option key={index} value={item}>{item}</option>
                        ))}
                    </select>
                </div>
                
                <button
                    onClick={handleRefresh}
                    className="px-3 py-1 bg-black text-white rounded-lg text-sm hover:bg-gray-700 transition duration-300 ml-4">
                    새로고침
                </button>
            </div>

            <div className="flex justify-center items-center mb-3"></div>
        </section>
    );
}

export default DashboardCheckBox;
