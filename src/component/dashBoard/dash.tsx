import Cdate from "./Cdate";
import BodyChart from "./components/BodyChart";
import BodySet from "./components/BodySet";

function Dash()
{
    return(
        <div>
            <Cdate />
            <div id="body-list"><BodySet /></div>
            <div><BodyChart /></div>
        </div>
    )
}

export default Dash;