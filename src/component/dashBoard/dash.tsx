import Cdate from "./Cdate";
import BodyChart from "./components/BodyChart";
import BodySet from "./components/BodySet";
import ChartLine from "./ChartLine";

function Dash()
{
    return(
        <div>
            <Cdate />
            <div id="body-list"><BodySet /></div>
            <div><BodyChart /></div>
            <ChartLine />
        </div>
    )
}

export default Dash;