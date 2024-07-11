import Cdate from "./Cdate";
import BodyChart from "./components/BodyChart";
import BodySet from "./components/BodySet";
import ChartLine from "./ChartLine";

function Dash()
{
    return(
        <div>
            <Cdate />
            <ChartLine />
            <div id="body-list"><BodySet /></div>
            <div><BodyChart /></div>
        </div>
    )
}

export default Dash;