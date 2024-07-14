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

const labels = ['January', 'February', 'March', 'April', 'May', 'June', 'July'];

export const data = {
  labels,
  datasets: [
    {
      label: 'Month',
      data: [30, 50, 90, 12, 95, 89, 99],
      borderColor: 'rgb(255, 99, 132)',
      backgroundColor: 'rgba(255, 99, 132, 0.2)',
      fill: true,
    },
  ],
};

const ChartLine = () => {
  
  return (
    <div>
      <div>
        <Line options={options} data={data}  style={{width: 550, height: 300}}/>
      </div>
    </div>
  )
  
}


export default ChartLine;