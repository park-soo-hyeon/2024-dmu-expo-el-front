import React, { useState, useEffect } from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { ChartOptions } from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

interface RadarChartData {
  labels: string[];
  datasets: {
    label: string;
    backgroundColor: string;
    borderColor: string;
    pointBackgroundColor: string;
    pointBorderColor: string;
    pointHoverBackgroundColor: string;
    pointHoverBorderColor: string;
    data: number[];
  }[];
}

interface VisibleDataProps {
  memberId?: string; // 선택적 속성으로 변경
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

const BodyChart: React.FC<VisibleDataProps> = ({ memberId, selectDATA }) => {
  const [todayScores, setTodayScores] = useState<number[]>([]);
  const [yesterdayScores, setYesterdayScores] = useState<number[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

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
      } catch (error) {
        console.error('점수를 가져오는 중 오류 발생:', error);
    } finally {
        setLoading(false);
    }
};

  const fetchData = async () => {
    if (!selectDATA) return;

    setLoading(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${memberId}/${selectDATA}`, { method: 'GET' });
      if (!response.ok) {
        throw new Error('데이터를 가져오는데 실패했습니다.');
      }
      const result: FullPMData = await response.json();
      console.log('API 응답 데이터: ', result);

      const today = [
        result.handMove,
        result.handRange,
        result.handDetail,
        result.handLong,
        result.handStable,
      ];
      setTodayScores(today);

      const yesterday = [
        result.handMove2,
        result.handRange2,
        result.handDetail2,
        result.handLong2,
        result.handStable2,
      ];
      setYesterdayScores(yesterday);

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

  // 차트 옵션
  const options: ChartOptions<'radar'> = {
    responsive: true,
    maintainAspectRatio: true,
    elements: {
      line: {
        borderWidth: 6,
      },
    },
  };

  // 차트에 표시할 데이터
  const data: RadarChartData = {
    labels: ['손가락 움직임', '손목 관절 가동 범위', '손가락 정밀 작업 능력', '손 장시간 사용 지구력', '손목 안정성'],
    datasets: [
      {
        label: 'Today',
        backgroundColor: 'rgba(249, 36, 121, 0.2)',
        borderColor: 'rgba(249, 36, 121, 1)',
        pointBackgroundColor: 'rgba(199, 0, 46, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(75, 192, 192, 1)',
        data: todayScores,
      },
      {
        label: 'Before',
        backgroundColor: 'rgba(227, 177, 13, 0.2)',
        borderColor: 'rgba(227, 177, 13, 1)',
        pointBackgroundColor: 'rgba(227, 177, 13, 1)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgba(255, 99, 132, 1)',
        data: yesterdayScores,
      },
    ],
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="w-1/2 h-1/2 p-4 flex items-center justify-center">
      <div id='graph' className="relative text-center w-full h-full border border-gray-300 shadow-md p-5 m-5 mx-auto z-1">
        <h2 className="text-2xl mb-4 font-customFont">재활 진척도</h2>
        <Radar options={options} data={data} className='w-full mx-auto' />
      </div>
    </div>
  );
};

export default BodyChart;
