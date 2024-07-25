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

interface PMData {
  handMove: number,
  handRange: number,
  handDetail: number,
  handLong: number,
  handStable: number,
  lastDate: string,
}

const ChartLine = () => {
  const [lineData, setLineData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiGet = async () => {
    const apiUrl = `/api/PMData/member1`;

    try{
      const response = await fetch(apiUrl, {method: 'GET'});
      if (!response.ok) {
        throw new Error('네트워크 응답이 올바르지 않습니다.');
      }
      const data = await response.json();
      console.log('Api 응답 데이터: ', data);
      return data;
    } catch(err) {
      console.error('데이터를 불러오는 중 오류 발생: ', err);
      setError('데이터를 불러오는 중 오류가 발생했습니다.');
      return null;
    }
  };

  const fetchLine = async () => {
    setLoading(true);
    const data = await apiGet();
    if (data) {
      const labels = data.map((item: PMData) => item.lastDate);
      const scores = data.map((item: PMData) => (item.handMove + item.handRange + item.handDetail + item.handLong + item.handStable)/5);

      setLineData({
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
      });
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLine();
  },[]);

  if(loading) return <div>로딩중..</div>;
  if(error) return <div>에러가 발생했습니다: {error}</div>;
  if(!lineData) return <div>데이터가 없습니다.</div>;
  
  return (
    <div className="w-1/2 h-1/2 p-4 flex items-center justify-center">
      <div className="w-full h-full">
        <Line options={options} data={lineData} />
      </div>
    </div>
  )
}


export default ChartLine;