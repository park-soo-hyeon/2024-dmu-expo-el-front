import React, { useEffect, useState } from 'react';
import { YesterdayDummy } from '../../YesterdayDummy/YesterdayDummy';

interface VisibleDataProps {
    memberId: string;
}

interface PMData {
    handMove: number;
    handRange: number;
    handDetail: number;
    handLong: number;
    handStable: number;
    lastDate: string;
}

const VisibleData: React.FC<VisibleDataProps> = ({ memberId }) => {
    const [gameData, setGameData] = useState<PMData[]>([]);
    const [todayScores, setTodayScores] = useState<number[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [ranges, setRanges] = useState<number[]>([]);
    const [warnings, setWarnings] = useState<number[]>([]);

    const fetchTodayScores = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${memberId}`, { method: 'GET' });
            if (!response.ok) {
                throw new Error('데이터를 가져오는데 실패했습니다.');
            }
            const result: PMData[] = await response.json();
            console.log('Api 응답 데이터: ', result);
            setGameData(result);
            const scores = result.map((item: PMData) => {
                return [
                    item.handMove,
                    item.handRange,
                    item.handDetail,
                    item.handLong,
                    item.handStable,
                ];
            })[1];
            setTodayScores(scores);

            // 범위와 경고 값을 설정합니다.
            const newRanges = scores.map((score) => {
                if (score >= 0 && score < 50) return 1;
                else if (score >= 50 && score < 80) return 2;
                else return 3;
            });
            setRanges(newRanges);

            const newWarnings = newRanges.map((range) => (range === 1 ? 1 : 0));
            setWarnings(newWarnings);

        } catch (error) {
            console.error('오늘 점수를 가져오는 중 오류 발생:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTodayScores();
    }, [memberId]);

    const yesterdayScores = [
        YesterdayDummy.handMove,
        YesterdayDummy.handRange,
        YesterdayDummy.handDetail,
        YesterdayDummy.handLong,
        YesterdayDummy.handStable
    ];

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
        <div className="relative top-[-20px] scale-[95%] left-[-18px]">
            {DataName.map((name, index) => {
                if (index >= todayScores.length) {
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
                    <div key={index} className="flex flex-col items-start gap-[10px] mb-3 top-[-20px]">
                        <div className="flex items-center relative mb-0.5 w-full">
                            <span className="font-bold">{name}</span>
                            <div className={`absolute right-0  flex ml-[100px] px-5 py-2 rounded-full font-bold text-white text-center ${getRangeClass(ranges[index])}`}>
                            {warnings[index] === 1 && <span className="absolute left-[-50px] text-2xl text-red-500">⚠</span>}
                                <span className="m-0 whitespace-nowrap">{getRangeText(ranges[index])}</span>
                            </div>
                        </div>
                        <div className="flex items-center w-full mt-[10px] ">
                            <p id="today" className="text-sm">{todayScores[index]}점</p>
                            <p id="difference" className="ml-1">{differenceDisplay}</p>
                            <div className="w-[360px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                        </div>
                        
                    </div>
                );
            })}
        </div>
    );
};

const BodyDataList: React.FC = () => {
    const userName = 'Hong gildong';
    const memberId = 'member1';

    return (
        <div className="w-1/2 h-1/2 p-4 flex items-center justify-center">
        <div className="relative text-center w-full h-full border border-gray-300 shadow-md p-5 m-5 mx-auto z-1">
            <div className="scale-[80%] ml-[50px]">
                <h5 className="absolute whitespace-nowrap top-[-60px] left-[44%] transform -translate-x-1/2 font-bold text-3xl p-0 p-2">
                    Hong gildong님의 신체 측정 데이터입니다.
                </h5>
                        <div className="w-[600px] h-[380px] bg-[#FCFCFC] rounded-lg relative shadow-md">
                        <div className="absolute scale-[90%] top-2 left-[15%]">
                                <VisibleData memberId={memberId} />
                        </div>
                        </div>
                    </div>
                </div>          
        </div>
    );
};

export default BodyDataList;
