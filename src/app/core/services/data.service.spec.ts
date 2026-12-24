import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom, skip } from 'rxjs';
import { DataService } from './data.service';

describe('DataService', () => {
  let service: DataService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(DataService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('loads and maps Canada records', async () => {
    const pending = firstValueFrom(service.canadaState$.pipe(skip(1)));
    const req = http.expectOne('assets/data/canada-data.json');
    req.flush([
      {
        pruid: '1',
        prname: 'Canada',
        prnameFR: 'Canada',
        date: '2024-05-25',
        reporting_week: '21',
        reporting_year: '2024',
        update: '',
        totalcases: '4964587',
        numtotal_last7: '10',
        ratecases_total: '1',
        numdeaths: '59644',
        numdeaths_last7: '2',
        ratedeaths: '1',
        ratecases_last7: '1',
        ratedeaths_last7: '1',
        numtotal_last14: '1',
        numdeaths_last14: '1',
        ratetotal_last14: '1',
        ratedeaths_last14: '1',
        avgcases_last7: '1.5',
        avgincidence_last7: '1',
        avgdeaths_last7: '1.2',
        avgratedeaths_last7: '1',
      },
    ]);

    const state = await pending;
    expect(state.status).toBe('ready');
    expect(state.data[0]?.totalCases).toBe(4964587);
  });

  it('surfaces Ontario loader errors', async () => {
    const pending = firstValueFrom(service.ontarioState$.pipe(skip(1)));
    http.expectOne('assets/data/ontario-cases.json').flush('nope', {
      status: 500,
      statusText: 'Server Error',
    });
    const state = await pending;
    expect(state.status).toBe('error');
    expect(state.error).toContain('Ontario');
  });
});
