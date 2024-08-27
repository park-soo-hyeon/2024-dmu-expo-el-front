import React, { useEffect, useState } from 'react';
import { YesterdayDummy } from '../../YesterdayDummy/YesterdayDummy';

interface VisibleDataProps2 {
    userName : string;
    memberId : string;
    test?: boolean; 
}

interface VisibleDataProps {
    memberId: string;
    test: boolean; 
}

interface PMData {
    handMove: number;
    handRange: number;
    handDetail: number;
    handLong: number;
    handStable: number;
    lastDate: string;
}

const VisibleData: React.FC<VisibleDataProps> = ({ memberId , test }) => {
    const [gamedata, setGameData] = useState<PMData[]>([]);
    const [todayScores, setTodayScores] = useState<number[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [ranges, setRanges] = useState<number[]>([]);
    const [warnings, setWarnings] = useState<number[]>([]);

    const targetIds = ['G001', 'G002', 'G003'];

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
            <div className={test ? "relative top-[-20px] scale-[95%] left-[-18px]" : ""}>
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
                    <>
                    {test ?
                    <div key={index} className="flex flex-col items-start gap-[10px] mb-3 top-[-20px]">
                        <div className="flex items-center relative mb-0.5 w-full">
                            <span className="font-bold">{name}</span>
                            <div className={`absolute right-0  flex ml-[100px] px-5 py-2 rounded-full font-bold text-white text-center ${getRangeClass(ranges[index])}`}>
                                {warnings[index] === 1 && <span className="absolute left-[-30px] text-2xl text-red-500">⚠</span>}
                                <span className="m-0 whitespace-nowrap">{getRangeText(ranges[index])}</span>
                            </div>
                        </div>
                        <div className="flex items-center w-full mt-[10px] ">
                            <p id="today" className="text-sm">{todayScores[index]}점</p>
                            <p id="difference" className="ml-1">{differenceDisplay}</p>
                            <div className="w-[200px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                        </div>
                        
                    </div>
                    :
                        <div className='flex items-center justify-between'>{DataName[index]}
                            <div className={`float-right flex w-[70px] h-6 justify-center items-center rounded-full font-bold text-white ${getRangeClass(ranges[index])}`}>
                                <span className="m-0 whitespace-nowrap">{getRangeText(ranges[index])}</span>
                            </div>
                        </div>}
                    </>
                );
            })}
        </div>
    );
};

const BodySet: React.FC<VisibleDataProps2> = ({test}) => {
    
    const userName = 'Hong gildong';
    const memberId = 'member1';

    return (
        <>{
            test == undefined ?
            <div className="scale-[80%] ml-[30px]">
                <h5 className="absolute scale-[60%] whitespace-nowrap top-[-60px] left-[44%] transform -translate-x-1/2 font-bold text-3xl p-2">
                    {userName}님의 신체 측정 데이터입니다.
                </h5>
                <div className="w-[350px] h-[400px]  bg-[#FCFCFC] rounded-lg relative shadow-md">
                    <div className="absolute scale-[90%] top-2 left-[15%]">
                        <VisibleData memberId={memberId} test={true}/>
                    </div>
                    
                </div>
            </div>
            :
            <VisibleData memberId={memberId} test={false} />
        }</>    
    );
};

export default BodySet;

/*
import React, { useEffect, useState } from 'react';
import { YesterdayDummy } from '../../YesterdayDummy/YesterdayDummy';

interface VisibleDataProps {
    index: number;
    memberId: string;
}

const VisibleData: React.FC<VisibleDataProps> = ({ index, memberId }) => {
    const [todayScores, setTodayScores] = useState<number[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [range, setRange] = useState<number>(0);
    const [warning, setWarning] = useState<number>(0);

    const fetchTodayScores = async () => {
        if (!memberId) {
            console.error('memberId는 데이터를 가져오기 위해 필요합니다.');
            return;
        }

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${memberId}`);
            if (!response.ok) {
                throw new Error('데이터를 가져오는데 실패했습니다.');
            }
            const data = await response.json();
            setTodayScores([
                data[0].handMove,
                data[0].handRange,
                data[0].handDetail,
                data[0].handLong,
                data[0].handStable
            ]);
            setLoading(false);
        } catch (error) {
            console.error('오늘 점수를 가져오는 중 오류 발생:', error);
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

    useEffect(() => {
        if (todayScores.length > 0 && index >= 0 && index < todayScores.length) {
            checkScore(todayScores[index]);
        }
    }, [todayScores, index]);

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

    if (loading) {
        return <div className="flex flex-col gap-6">Loading...</div>;
    }

    if (index < 0 || index >= todayScores.length) {
        return <div className="flex flex-col gap-6">Invalid index</div>;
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
        <div className="scale-[80%]">
            <div className="flex flex-col gap-6">
                <div className="flex items-center relative mb-0.5">
                    <span className="font-bold">{DataName[index]}</span>
                    <div className={`absolute left-60 flex px-5 py-2 rounded-full font-bold text-white text-center ${getRangeClass()}`}>
                        {warning === 1 && <span className="absolute left-[-30px] top-1/2 transform -translate-y-1/2 text-xl text-red-500">⚠</span>}
                        <span className="m-0 whitespace-nowrap">{getRangeText()}</span>
                    </div>
                </div>
                <div className="flex items-center ml-4 mt-[-20px]">
                    <p id="today" className="text-sm">{todayScores[index]}점</p>
                    <p id="difference" className="text-xs ml-1">&nbsp;{differenceDisplay}</p>
                </div>
            </div>
        </div>
    );
};

interface BodySetProps {
    memberId: string;
    userName: string;
}

const BodySet: React.FC<BodySetProps> = ({ memberId, userName }) => {
    return (
        <div className="scale-[80%]">
            <h5 className='font-bold relative ml-10 p-2 z-20'>{userName}님의 신체 측정 데이터</h5>
            <div className="w-[350px] h-[400px] bg-[#FCFCFC] rounded-lg relative ml-10 p-5 z-10 shadow-md">
                <div className="absolute top-4 left-5 z-20">
                    <VisibleData index={0} memberId={memberId} />
                    <div className="w-[260px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                    <VisibleData index={1} memberId={memberId} />
                    <div className="w-[260px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                    <VisibleData index={2} memberId={memberId} />
                    <div className="w-[260px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                    <VisibleData index={3} memberId={memberId} />
                    <div className="w-[260px] h-[2px] bg-[#F2F2F2] my-5 mb-1.5"></div>
                    <VisibleData index={4} memberId={memberId} />
                </div>
            </div>
        </div>
    );
};

export default BodySet;
*/