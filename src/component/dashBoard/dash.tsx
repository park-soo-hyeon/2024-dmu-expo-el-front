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

const Dash: React.FC<DashProps> = ({memberId}) => {
  const navigation = useNavigate();
  const userName = sessionStorage.getItem("userName");
  const [averageData, setAverageData] = useState([]);
  const [selectDATA , setSelectDATA] = useState(0)

  useEffect(() => {
    if (memberId === null) {
      alert("잘못된 접근입니다.");
      navigation("/");
    }
  }, [memberId, navigation]); // navigation도 의존성 배열에 추가


  return (
    <div className='flex flex-col items-center justify-center mx-auto'>
      <div className='bg-neutral-100 w-full'>
        <h1 className='text-center font-customFont-bold'>{userName ? `${userName}님의 대시보드 입니다.` : "대시보드 입니다."}</h1>
        <DashboardCheckBox setAverageData={setAverageData} setSelectDATA={setSelectDATA} />
      </div>
      <div 
        className="flex flex-wrap w-screen top-[-10px]" 
        style={{ width: 'calc(100vw - 300px)', height: 'calc(100vh - 200px)' }}
      >
        <BodyDataList memberId={memberId ||''} userName={userName || '사용자'} selectDATA={selectDATA}/>
        <ChartLine memberId={memberId} averageData={averageData} /> {/* typo 수정: menberId → memberId */}
        <BodyChart memberId={memberId} />
        <Cdate/>
      </div>
    </div>
  );
};

export default Dash;
