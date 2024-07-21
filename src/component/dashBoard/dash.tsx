import Cdate from "./Cdate";
import BodyChart from "./components/BodyChart";
import BodyDataList from "./components/BodyDataList";
import ChartLine from "./ChartLine";


function Dash()
{
    return(
        <div className="flex flex-wrap w-screen top-[-10px]" style={{ width: 'calc(100vw - 300px)', height: 'calc(100vh - 100px)'}}>
            <BodyDataList />
            <ChartLine />

            <BodyChart />
            <Cdate />
        </div>
    )
}

export default Dash;