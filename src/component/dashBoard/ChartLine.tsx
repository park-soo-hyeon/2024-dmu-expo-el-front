import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const ChartLine = () => {
  return (
    <div>
      <div style={{width: 550, height: 250}}>
        <Line data={dd} />
      </div>
    </div>
  )
  
}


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

export default ChartLine;