import React, { useEffect, useState } from 'react';

interface VisibleDataProps2 {
    memberId: string;
    test?: boolean;
    selectDATA?: number; // selectDATA를 props로 추가
    userName? : string | null; // userName을 props로 추가
}

interface VisibleDataProps {
    memberId: string;
    test: boolean;
    selectDATA?: number; // selectDATA를 props로 추가
}

interface FullPMData {
    handMove: number;
    handRange: number;
    handDetail: number;
    handLong: number;
    handStable: number;
    date: string;
    handMove2: number;
    handRange2: number;
    handDetail2: number;
    handLong2: number;
    handStable2: number;
    date2: string;
}

const VisibleData: React.FC<VisibleDataProps> = ({ memberId, test, selectDATA }) => {
    const [todayScores, setTodayScores] = useState<number[]>([]);
    const [yesterdayScores, setYesterdayScores] = useState<number[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [ranges, setRanges] = useState<number[]>([]);
    const [warnings, setWarnings] = useState<number[]>([]);

    const fetchScores = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${memberId}`, { method: 'GET' });
            if (!response.ok) {
                throw new Error('데이터를 가져오는데 실패했습니다.');
            }
            const result: FullPMData = await response.json();
            console.log('API 응답 데이터:', result);

            // 오늘의 데이터와 어제의 데이터를 각각 분리
            const today = [
                result.handMove,
                result.handRange,
                result.handDetail,
                result.handLong,
                result.handStable,
            ];

            const yesterday = [
                result.handMove2,
                result.handRange2,
                result.handDetail2,
                result.handLong2,
                result.handStable2,
            ];

            setTodayScores(today);
            setYesterdayScores(yesterday);

            const newRanges = today.map((score) => {
                if (score >= 0 && score < 50) return 1;
                else if (score >= 50 && score < 80) return 2;
                else return 3;
            });
            setRanges(newRanges);

            const newWarnings = newRanges.map((range) => (range === 1 ? 1 : 0));
            setWarnings(newWarnings);

        } catch (error) {
            console.error('점수를 가져오는 중 오류 발생:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchData = async () => {
        if (!selectDATA) return;

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${memberId}/${selectDATA}`, { method: 'GET' });
            const result: FullPMData = await response.json();
            console.log('API 응답 데이터:', result);

            // 오늘의 데이터와 어제의 데이터를 각각 분리
            const today = [
                result.handMove,
                result.handRange,
                result.handDetail,
                result.handLong,
                result.handStable,
            ];

            const yesterday = [
                result.handMove2,
                result.handRange2,
                result.handDetail2,
                result.handLong2,
                result.handStable2,
            ];

            setTodayScores(today);
            setYesterdayScores(yesterday);

            const newRanges = today.map((score) => {
                if (score >= 0 && score < 50) return 1;
                else if (score >= 50 && score < 80) return 2;
                else return 3;
            });
            setRanges(newRanges);

            const newWarnings = newRanges.map((range) => (range === 1 ? 1 : 0));
            setWarnings(newWarnings);

        } catch (error) {
            console.error('점수를 가져오는 중 오류 발생:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchScores();
    }, [memberId]);

    useEffect(() => {
        fetchData();
    }, [selectDATA]);

    const DataName: string[] = [
        "손가락 움직임 평가 점수",
        "손목 관절 가동 범위 점수",
        "손가락 정밀 작업 능력 점수",
        "손 장시간 사용 지구력 평가 점수",
        "손목 안정성 테스트 점수"
    ];

    const getRangeClass = (range: number) => {
        if (range === 3) {
            return 'bg-green-400';
        } else if (range === 2) {
            return 'bg-yellow-400';
        } else if (range === 1) {
            return 'bg-red-400';
        } else {
            return '';
        }
    };

    const getRangeText = (range: number) => {
        if (range === 3) {
            return '양호';
        } else if (range === 2) {
            return '주의';
        } else if (range === 1) {
            return '경고';
        } else {
            return '';
        }
    };

    if (loading) {
        return <div className="flex flex-col gap-6">Loading...</div>;
    }

    return (
        <div className={test ? "text-center" : ""}>
            {DataName.map((name, index) => {
                if (index >= todayScores.length || index >= yesterdayScores.length) {
                    return <div key={index} className="flex flex-col gap-6">Invalid index</div>;
                }

                const scoreDifference = todayScores[index] - yesterdayScores[index];
                const absDifference = Math.abs(scoreDifference);
                let differenceDisplay = absDifference.toString();

                if (scoreDifference > 0) {
                    differenceDisplay += ' ▲';
                } else if (scoreDifference < 0) {
                    differenceDisplay += ' ▼';
                } else {
                    differenceDisplay += ' ㅡ';
                }

                return (
                    <div key={index} className="flex flex-col items-start w-full">
                        <div className="flex items-center justify-between w-full mb-0.5">
                            <span className="font-bold text-base">{name}</span>
                            <div className={`flex ml-4 px-5 py-1 rounded-full font-bold text-white text-center ${getRangeClass(ranges[index])}`}>
                                {warnings[index] === 1 && <span className="mr-2 text-base text-red-500">⚠</span>}
                                <span className="whitespace-nowrap">{getRangeText(ranges[index])}</span>
                            </div>
                        </div>

                        <div className="flex text-xs items-center justify-between w-full">
                            <div className="flex items-center space-x-1">
                                <p id="today" className="text-sm">{todayScores[index]}점</p>
                                <p id="difference">{differenceDisplay}</p>
                            </div>
                            <div className="w-[400px] h-[2px] bg-[#F2F2F2]"></div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const BodyDataList: React.FC<VisibleDataProps2> = ({ memberId, test, selectDATA, userName }) => {
    return (
        <>
            {test === undefined ? (
                <div className="w-1/2 h-1/2 p-4 flex items-center justify-center">
                    <div className="text-center w-full h-full border p-2 border-gray-300 shadow-md mx-auto z-1">
                        <h5 className="font-customFont-bold text-xl">
                            신체 측정 데이터
                        </h5>
                        <div className="scale-[95%] mx-auto bg-[#FCFCFC] rounded-lg relative shadow-md max-h-[90%] max-w-[90%]">
                            {memberId ? (
                                <VisibleData memberId={memberId} test={true} selectDATA={selectDATA} userName={userName} />
                            ) : (
                                <div className="flex justify-center items-center w-full h-full">
                                    <p className="text-gray-500">회원 정보가 없습니다.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ) : (
                memberId ? (
                    <VisibleData memberId={memberId} test={false} selectDATA={selectDATA} userName={userName} />
                ) : (
                    <div className="flex justify-center items-center w-full h-full">
                        <p className="text-gray-500">회원 정보가 없습니다.</p>
                    </div>
                )
            )}
        </>
    );
};




export default BodyDataList;

