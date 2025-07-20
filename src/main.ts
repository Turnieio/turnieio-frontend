import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import {provideHttpClient} from '@angular/common/http';
import {routes} from './app/app.routes';
import {provideRouter} from '@angular/router';
// import {TournamentComponent} from './app/tournamentTest/tournament.component';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

// bootstrapApplication(TournamentComponent, {
//     providers: [
//         provideRouter(routes),
//         provideHttpClient() // ✅ Required for HttpClient to work
//     ]
// });
