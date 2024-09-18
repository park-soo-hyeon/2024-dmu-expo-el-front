import React, { useEffect } from 'react';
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
  const navigation = useNavigate()
  const memberId = sessionStorage.getItem("userId")
  const userName = sessionStorage.getItem("userName")
  
  useEffect(() => {
    if(memberId == null){
      alert("잘못된 접근입니다.")
      navigation("/")
    }
  },[memberId])

  return (
    <div>
      <h1>{userName}님의 대시보드 입니다.</h1>
      <DashboardCheckBox />
      <div className="flex flex-wrap w-screen top-[-10px]" style={{width: 'calc(100vw - 300px)' , height: 'calc(100vh - 200px)'}}>
        <BodyDataList memberId={memberId} userName={userName} />
        <ChartLine  menberId = {memberId} />
        <BodyChart memberId={memberId}/>
        <Cdate />
      </div>
    </div>
  );
};

export default Dash;
