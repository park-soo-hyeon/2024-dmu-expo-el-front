import Cdate from "./Cdate";
import BodyChart from "./components/BodyChart";
import BodySet from "./components/BodySet";
import ChartLine from "./ChartLine";


function Dash()
{
    return(
        <div style={{display: 'flex', gap: '10px'}}>
            <div style={{display: 'grid', gap: '20px'}}>
                <BodySet />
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