import Cdate from "./Cdate";
import BodyChart from "./components/BodyChart";
import BodyDataList from "./components/BodyDataList";
import ChartLine from "./ChartLine";


function Dash()
{
    return(
        <div style={{display: 'flex', gap: '10px'}}>
            <div style={{display: 'grid', gap: '20px'}}>
                <BodyDataList />
                <Cdate />
            </div>
            <div>
                <ChartLine />
                <BodyChart />
            </div>
        </div>
    )
}

export default Dash;