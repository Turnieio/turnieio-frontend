export interface TournamentCreateModel {
    name: string
    type: string
    stage: string
    players: string[]
    boulders: number
    moves: number,
    gamesNumber: number,
    finalFormat: string
}
