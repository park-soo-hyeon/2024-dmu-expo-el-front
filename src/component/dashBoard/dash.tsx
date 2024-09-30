import React, { useEffect, useState } from 'react';
import Cdate from "./Cdate";
import BodyChart from "./components/BodyChart";
import BodyDataList from "./components/BodyDataList";
import ChartLine from "./ChartLine";
import { useNavigate } from 'react-router-dom';
import DashboardCheckBox from './DashboardCheckBox';

interface DashProps {
  memberId: string | null;
}

const Dash: React.FC<DashProps> = () => {
  const navigation = useNavigate();
  const memberId = sessionStorage.getItem("userId");
  const userName = sessionStorage.getItem("userName");
  const [averageData, setAverageData] = useState([]);
  const [selectDATA, setSelectDATA] = useState(0);

  useEffect(() => {
    if (memberId === null) {
      alert("잘못된 접근입니다.");
      navigation("/");
    }
  }, [memberId, navigation]);

  return (
    <div className='flex flex-col items-center justify-center mx-auto'>
      <div className='bg-neutral-100 w-full'>
        <h1 className='text-center font-customFont-bold'>{userName}님의 대시보드 입니다.</h1>
        <DashboardCheckBox setAverageData={setAverageData} setSelectDATA={setSelectDATA} />
      </div>
      <div 
        className="flex flex-wrap w-screen top-[-10px]" 
        style={{ width: 'calc(100vw - 300px)', height: 'calc(100vh - 200px)' }}
      >
        {memberId ? (
          <BodyDataList memberId={memberId} selectDATA={selectDATA} />
        ) : (
          <div className="flex justify-center items-center w-full h-full">
            <p className="text-gray-500">회원 정보가 없습니다.</p>
          </div>
        )}
        {memberId ? (
          <ChartLine memberId={memberId} averageData={averageData} />
        ) : (
          <div className="flex justify-center items-center w-full h-full">
            <p className="text-gray-500">데이터를 표시할 수 없습니다.</p>
          </div>
        )}
        {memberId ? (
          <BodyChart memberId={memberId} selectDATA={selectDATA} />
        ) : (
          <div className="flex justify-center items-center w-full h-full">
            <p className="text-gray-500">차트를 표시할 수 없습니다.</p>
          </div>
        )}
        <Cdate />
      </div>
    </div>
  );
};

export default Dash;
