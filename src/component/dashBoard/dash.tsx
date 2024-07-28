import React from 'react';
import Cdate from "./Cdate";
import BodyChart from "./components/BodyChart";
import BodyDataList from "./components/BodyDataList";
import ChartLine from "./ChartLine";

interface DashProps {
  memberId: string;
}

const Dash: React.FC<DashProps> = ({ memberId }) => {
  return (
    <div className="flex flex-wrap w-screen top-[-10px]" style={{ width: 'calc(100vw - 300px)', height: 'calc(100vh - 100px)'}}>
      <BodyDataList memberId={memberId} />
      <ChartLine />
      <BodyChart memberId={memberId}/>
      <Cdate />
    </div>
  );
};

export default Dash;
