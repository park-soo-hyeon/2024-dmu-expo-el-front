import React, { useEffect, useState } from 'react';
import { gameData } from '../../dummyData/dummyData';

interface VisibleDataProps {
    index: number;
}

const VisibleData: React.FC<VisibleDataProps> = ({ index }) => {
    const { dummyScores, yesterdayScores } = gameData;

    const DataName: string[] = [
        "손가락 움직임 평가 점수",
        "손목 관절 가동 범위 점수",
        "손가락 정밀 작업 능력 점수",
        "손 장시간 사용 지구력 평가 점수",
        "손목 안정성 테스트 점수"
    ];

    if (index < 0 || index >= dummyScores.length) {
        return <div className="flex flex-col gap-6">Invalid index</div>;
    }

    const scoreDifference = dummyScores[index] - yesterdayScores[index];
    const absDifference = Math.abs(scoreDifference);
    let differenceDisplay = absDifference.toString();

    if (scoreDifference > 0) {
        differenceDisplay += ' ▲';
    } else if (scoreDifference < 0) {
        differenceDisplay += ' ▼';
    } else {
        differenceDisplay += ' ㅡ';
    }

    const [range, setRange] = useState<number>(0);
    const [warning, setWarning] = useState<number>(0);

    useEffect(() => {
        checkScore(dummyScores[index]);
    }, [dummyScores[index]]);

    const checkScore = (score: number) => {
        let rangeValue = 0;

        if (score >= 0 && score < 50) {
            rangeValue = 1;
        } else if (score >= 50 && score < 80) {
            rangeValue = 2;
        } else if (score >= 80) {
            rangeValue = 3;
        }

        setRange(rangeValue);

        if (rangeValue === 1) {
            setWarning(1);
        } else {
            setWarning(0);
        }
    };

    const getRangeClass = () => {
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

    const getRangeText = () => {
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

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center relative mb-0.5">
                <span className="font-bold">{DataName[index]}</span>
                <div className={`absolute left-80 flex px-5 py-2 rounded-full font-bold text-white text-center ${getRangeClass()}`}>
                    {warning === 1 && <span className="absolute left-[-30px] top-1/2 transform -translate-y-1/2 text-xl text-red-500">⚠</span>}
                    <span className="m-0 whitespace-nowrap">{getRangeText()}</span>
                </div>
            </div>
            <div className="flex items-center ml-4 mt-[-20px]">
                <p id="today" className="text-sm">{dummyScores[index]}점</p>
                <p id="difference" className="text-xs ml-1">&nbsp;{differenceDisplay}</p>
            </div>
        </div>
    );
};

const BodyDataList: React.FC = () => {
    const { ID } = gameData;

    return (
        <div className="w-1/2 h-1/2 p-4 flex items-center justify-center">
            <div className="relative text-center w-full h-full border border-gray-300 shadow-md p-5 m-5 mx-auto z-1">
                <div className="scale-[80%] ml-[50px]">
                    <h5 className="absolute whitespace-nowrap top-[-60px] left-[44%] transform -translate-x-1/2 font-bold text-3xl p-0 p-2">
                        {ID}님의 신체 측정 데이터입니다.
                    </h5>
                    <div className="w-[600px] h-[380px] bg-[#FCFCFC] rounded-lg relative shadow-md">
                        <div className="absolute scale-[90%] top-2 left-[15%]">
                            <VisibleData index={0} />
                            <div className="w-[350px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                            <VisibleData index={1} />
                            <div className="w-[350px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                            <VisibleData index={2} />
                            <div className="w-[350px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                            <VisibleData index={3} />
                            <div className="w-[350px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                            <VisibleData index={4} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BodyDataList;
