
import 'react-calendar/dist/Calendar.css';
import { useState } from "react";
import moment from "moment";
import { StyledCalendarWrapper, StyledCalendar } from "./CdateStyle";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

function Cdate()
{
    const [value, onChange] = useState<Value>(new Date());

    return(
        <div>
            <StyledCalendarWrapper>
                <StyledCalendar onChange={onChange} value={value} formatDay={(locale, date) => moment(date).format("D")}
                    calendarType="gregory" showNeighboringMonth={false} next2Label={null} prev2Label={null}/>
            </StyledCalendarWrapper>
        </div>
    )
}

export default Cdate;