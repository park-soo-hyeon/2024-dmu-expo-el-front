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
} from "chart.js";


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
      text: '최근 일주일 데이터 종합 점수',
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

interface ChartLineProps {
  memberId: string;
  averageData: any[]; // 타입을 실제로 사용하는 형태에 맞게 수정하세요.
}


const ChartLine = ({averageData}) => {
  const [lineData, setLineData] = useState<{measurementDate: string; averageScore: number }[]>([]);
  const [labels, setLabels] = useState<string[]>([]);
  const [scores, setScores] = useState<number[]>([]);
  const memberId = sessionStorage.getItem("userId");

  const fetchWeekScores = async () => {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/average-scores/${memberId}`);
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
  fetchWeekScores();
},[]);

useEffect(() => {
  if (averageData && averageData.length > 0) {
    const newLabels = averageData.map((data) => data.measurementDate); 
    const newScores = averageData.map((data) => Number(data.averageScore)); 

    setLabels(newLabels);
    setScores(newScores);
  }else if(lineData.length > 0){
    const newLabels = lineData.map((data) => data.measurementDate);
    const newScores = lineData.map((data) => Number(data.averageScore));

      setLabels(newLabels);
      setScores(newScores);
  }
}, [averageData, lineData]);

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
  
  return (
    <div className="w-1/2 h-1/2 p-4">
      <div className="w-full h-full  flex  items-center justify-center border border-gray-300 shadow-md ">
        <Line options={options} data={totalData} />
      </div>
    </div>
  )
}


export default ChartLine;