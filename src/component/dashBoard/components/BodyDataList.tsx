import React from 'react';
import ScoreChecker from './ScoreChecker';
import VisibleData from './VisibleData';
import { gameData } from '../../dummyData/dummyData';
import './BodyDataList.css';

const BodyDataList: React.FC = () => {
    const { ID, dummyScores } = gameData;

    return (
        <div>
            <h5 id='IDData'>{ID}님의 신체 측정 데이터입니다.</h5>
            <div className="box">
                <div className='text-data'><VisibleData /></div>
                <div className="text-on-box"> 
                    <ScoreChecker score={dummyScores[0]} />
                    <div className="horizontal-line"></div>
                    <ScoreChecker score={dummyScores[1]} />
                    <div className="horizontal-line"></div>
                    <ScoreChecker score={dummyScores[2]} />
                    <div className="horizontal-line"></div>
                    <ScoreChecker score={dummyScores[3]} />
                    <div className="horizontal-line"></div>
                    <ScoreChecker score={dummyScores[4]} />
                </div>
            </div>
        </div>
    );
};

export default BodyDataList;
