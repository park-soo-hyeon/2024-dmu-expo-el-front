export interface GameData {
    ID: string;
    dummyScores: number[];
    yesterdayScores: number[];
}

export const gameData: GameData = {
    ID: "홍길동",
    dummyScores: [23, 45, 67, 89, 99],
    yesterdayScores: [23, 50, 50, 70, 100]
};
