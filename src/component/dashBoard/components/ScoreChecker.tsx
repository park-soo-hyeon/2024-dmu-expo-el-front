import React, { useEffect, useState } from 'react';
import './ScoreChecker.css';

interface ScoreCheckerProps {
    score: number;
}

const ScoreChecker: React.FC<ScoreCheckerProps> = ({ score }) => {
    const [range, setRange] = useState<number>(0);
    const [warning, setWarning] = useState<number>(0);

    useEffect(() => {
        checkScore(score);
    }, [score]);

    const checkScore = (score: number) => {
        let rangeValue = 0;

        if (score >= 0 && score < 50) {
            rangeValue = 1;
        } else if (score >= 50 && score < 80) {
            rangeValue = 2;
        } else if (score >= 80) {
            rangeValue = 3;
        }

        setRange(rangeValue);

        if (rangeValue === 1) {
            setWarning(1);
        } else {
            setWarning(0);
        }
    };

    const getRangeClass = () => {
        if (range === 3) {
            return 'status status-good';
        } else if (range === 2) {
            return 'status status-warning';
        } else if (range === 1) {
            return 'status status-alert';
        } else {
            return '';
        }
    };

    const getRangeText = () => {
        if (range === 3) {
            return '양호';
        } else if (range === 2) {
            return '주의';
        } else if (range === 1) {
            return '경고';
        } else {
            return '';
        }
    };

    return (
        <div>
            <div className={getRangeClass()}>
                {warning === 1 && <span className="icon">⚠</span>}
                {getRangeText()}
            </div>
        </div>
    );
};

export default ScoreChecker;

