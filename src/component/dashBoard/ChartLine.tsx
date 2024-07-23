import React, {useEffect, useState} from "react";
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
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('http://43.203.0.69:8080/api/PMData/gyuhan0114')
    .then((res) => res.json())
    .then((res) => {setPosts(res)});
  },[posts]);
  
  return (
    <div className="w-1/2 h-1/2 p-4 flex items-center justify-center">
      <div className="w-full h-full">
        <Line options={options} data={data} />
      </div>
    </div>
  )
}


export default ChartLine;