export interface TournamentCreateModel {
    name: string
    type: string
    stage: string
    players: string[]
    boulders: number
    moves: number,
    days: number,
    games: number,
    finalFormat: string
}
