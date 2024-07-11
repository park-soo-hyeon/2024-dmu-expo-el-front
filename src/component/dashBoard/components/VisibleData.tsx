import React from 'react';
import './VisibleData.css';
import { gameData } from '../../dummyData/dummyData';

const VisibleData: React.FC = () => {
    const { dummyScores, yesterdayScores } = gameData;

    const DataName: string[] = [
        "손가락 움직임 평가 점수",
        "손목 관절 가동 범위 점수",
        "손가락 정밀 작업 능력 점수",
        "손 장시간 사용 지구력 평가 점수",
        "손목 안정성 테스트 점수"
    ];

    const items = [];
    for (let index = 0; index < 5; index++) {
        const scoreDifference = dummyScores[index] - yesterdayScores[index];
        const absDifference = Math.abs(scoreDifference);
        let differenceDisplay = absDifference.toString();

        if (scoreDifference > 0) {
            differenceDisplay += ' ▲';
        } else if (scoreDifference < 0) {
            differenceDisplay += ' ▼';
        }

        items.push(
            <div key={index} className="data-item">
                {DataName[index]}
                <div className="data-scores">
                    <p id='today'>{dummyScores[index]}점</p>
                    <p id='difference'>&nbsp;{differenceDisplay}</p>
                </div>
            </div>
        );
    }

    return <div className="visible-data">{items}</div>;
};

export default VisibleData;
