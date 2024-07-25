import React from 'react';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { ChartOptions } from 'chart.js';
import { YesterdayDummy } from '../../YesterdayDummy/YesterdayDummy';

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

const BodyChart: React.FC = () => {
    const dummyScores = [
        YesterdayDummy.handMove,
        YesterdayDummy.handRange,
        YesterdayDummy.handDetail,
        YesterdayDummy.handLong,
        YesterdayDummy.handStable
    ];

    const yesterdayScores = [
        YesterdayDummy.handMove,
        YesterdayDummy.handRange,
        YesterdayDummy.handDetail,
        YesterdayDummy.handLong,
        YesterdayDummy.handStable
    ];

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
                data: dummyScores,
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

    return (
        <div className="w-1/2 h-1/2 p-4 flex items-center justify-center">
            <div id='graph' className="relative text-center w-full h-full border border-gray-300 shadow-md p-5 m-5 mx-auto z-1">
                <h2 className="text-2xl mb-4">재활 진척도</h2>
                <Radar options={options} data={data} className=' scale-[100%] ml-[23vh]'/>
            </div>
        </div>
    );
};

export default BodyChart;
