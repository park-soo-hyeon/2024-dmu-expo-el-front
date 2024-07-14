import Cdate from "./Cdate";
<<<<<<< HEAD
import BodyChart from "./components/BodyChart";
import BodySet from "./components/BodySet";
=======
>>>>>>> 35acc74 (대시보드 차트)
import ChartLine from "./ChartLine";


function Dash()
{
    return(
<<<<<<< HEAD
        <div style={{display: 'flex', gap: '10px'}}>
            <div style={{display: 'grid', gap: '20px'}}>
                <BodySet />
                <Cdate />
            </div>
            <div>
                <ChartLine />
                <BodyChart />
            </div>
=======
        <div>
            <Cdate />
            <ChartLine />
>>>>>>> 35acc74 (대시보드 차트)
        </div>
    )
}

export default Dash;