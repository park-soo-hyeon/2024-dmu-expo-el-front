import { Line } from "react-chartjs-2";
import {
<<<<<<< HEAD
  Chart,
=======
  Chart as ChartJS,
>>>>>>> 35acc74 (대시보드 차트)
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
<<<<<<< HEAD
  Filler,
} from "chart.js";


Chart.register(
=======
} from "chart.js";

ChartJS.register(
>>>>>>> 35acc74 (대시보드 차트)
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
<<<<<<< HEAD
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
=======
  Legend
);

const ChartLine = () => {
  return (
    <div>
      <div style={{width: 550, height: 250}}>
        <Line data={dd} />
>>>>>>> 35acc74 (대시보드 차트)
      </div>
    </div>
  )
  
}


<<<<<<< HEAD
=======
const labels = ["7월8일", "7월9일", "7월10일", "7월11일", "7월12일", "7월13일", "7월14일"];

export const dd = {
  labels,
  datasets: [
    {
    label: '손목 안정성',
    backgroundColor: "red",
    borderColor: "red",
    fill: false,
    data: [32, 42, 51, 60, 51, 95, 97],
    }, {
    label: '손가락 움직임',
    backgroundColor: "blue",
    borderColor: "blue",
    fill: false,
    data: [37, 42, 41, 37, 31, 44, 42],
  }, {
    label: '손가락 정밀 작업 능력 점수',
    backgroundColor: "green",
    borderColor: "green",
    fill: false,
    data: [60, 54, 54, 29, 27, 49, 52],
  }]
};

>>>>>>> 35acc74 (대시보드 차트)
export default ChartLine;