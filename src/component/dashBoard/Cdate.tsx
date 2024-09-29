
import 'react-calendar/dist/Calendar.css';
import { useState } from "react";
import moment from "moment";
import { StyledCalendarWrapper, StyledCalendar } from "./CdateStyle";

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

function Cdate()
{
    const [value, onChange] = useState<Value>(null);

    return(
        <div className="w-1/2 h-1/2 p-4 flex items-center justify-center">
            <div className="w-full h-full">
                <StyledCalendarWrapper>
                    <StyledCalendar onChange={onChange} value={value} formatDay={(locale, date) => date ? moment(date).format("D") : ''} 
                        calendarType="gregory" showNeighboringMonth={false} next2Label={null} prev2Label={null}/>
                </StyledCalendarWrapper>
            </div>
        </div>
    )
}

export default Cdate;