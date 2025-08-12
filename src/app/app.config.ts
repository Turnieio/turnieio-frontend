import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {provideHttpClient} from '@angular/common/http';
import {provideStore} from '@ngrx/store';
import {tournamentReducer} from './store/tournament/tournament.reducer';
import {scoreboardReducer} from './store/scoreboard/reducers/scoreboard.reducer';
import {provideEffects} from '@ngrx/effects';
import {TournamentEffects} from './store/tournament/tournament.effects';
import {provideStoreDevtools} from '@ngrx/store-devtools';
import {leadScoreboardReducer} from './store/scoreboard/reducers/leadScoreboard.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore({
        tournament: tournamentReducer,
        scoreboard: scoreboardReducer,
        leadScoreboard: leadScoreboardReducer
    }),
    provideEffects([TournamentEffects]),
    provideStoreDevtools()
  ]
};
