import {useEffect, useState} from "react";
import { Line } from "react-chartjs-2";
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  layouts,
} from "chart.js";
import Id from "../Id";


Chart.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
);

export const options = {
  type: 'line',
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '측정 데이터 종합 점수',
    },
    legend: {
      display: false
    },
  },
  Interaction: {
    mode: 'index',
    intersect: false,
  },
  scales: {
    x: {
      display: true,
    },
    y: {
      display: true,
      min: 0,
      max: 100,
    },
  },
};


const ChartLine = () => {
  const [lineData, setLineData] = useState([
  ]);


  let labels: string[] = [];
  let scores: number[] = [];

  const fetchTodayScores = async (fetchUserInfo) => {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/PMData/${fetchUserInfo.id}`);
        if (!response.ok) {
            throw new Error('데이터를 가져오는데 실패했습니다.');
        }
        const data = await response.json();
        setLineData(data);
        
    } catch (error) {
        console.error('오늘 점수를 가져오는 중 오류 발생:', error);
    }
};
  useEffect(()=>{
    console.log(123);
    fetchTodayScores();
  },[]);
  useEffect(()=>{
    console.log(lineData);
    lineData.map((data)=>{labels.push(data.lastDate)});
    lineData.map((data)=>{scores.push((Number(data.handMove)+Number(data.handRange)+Number(data.handDetail)+Number(data.handLong)+Number(data.handStable))/5)});
    console.log(scores);
  },[lineData]);

    
  
  const totalData = {
    labels,
    datasets: [
      {
        label: '일별 데이터',
        data: scores,
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        fill: true,
      },
    ],
  };
  

  console.log("로딩 상태: 시작");
  
  return (
    <div className="w-1/2 h-1/2 p-4 flex items-center justify-center">
      <div className="w-full h-full">
        <Line options={options} data={totalData} />
      </div>
    </div>
  )
}


export default ChartLine;