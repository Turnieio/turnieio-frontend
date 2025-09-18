// export type TftPlayerResult = {
//     resultPoints: number
//     days: {
//         [day: number]: DayResult
//     }
// }

// export type TftScoreboardState = {
//     [player: string]: TftPlayerResult
// }

export type GameResult = {
    points: number
}

export type DayResult = {
    games: GameResult[]
}

export type TftPlayerResult = {
    name: string
    resultPoints: number
    days: DayResult[]
}

export class TftScoreboardState {
    resultPoints: number = 0
    players: TftPlayerResult[] = []
}
