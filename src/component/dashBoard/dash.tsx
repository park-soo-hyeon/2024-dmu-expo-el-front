import Cdate from "./Cdate";
import BodyChart from "./components/BodyChart";
import BodyDataList from "./components/BodyDataList";
import ChartLine from "./ChartLine";


function Dash()
{
    return(
        <div className="flex flex-wrap w-screen" style={{ width: 'calc(100vw - 300px)', height: 'calc(100vh - 100px)'}}>
            <div className="w-1/2 h-1/2 p-4 flex items-center justify-center"><BodyDataList /></div>
            <ChartLine />

            <BodyChart />
            <Cdate />
        </div>
    )
}

export default Dash;