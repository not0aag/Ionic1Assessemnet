import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProvincesPage } from './provinces.page';

describe('ProvincesPage', () => {
  let fixture: ComponentFixture<ProvincesPage>;
  let http: HttpTestingController;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ProvincesPage],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProvincesPage);
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
  });

  it('filters provinces by search text', () => {
    http.expectOne('assets/data/canada-data.json').flush([
      {
        pruid: '35',
        prname: 'Ontario',
        prnameFR: 'Ontario',
        date: '2024-09-21',
        reporting_week: '38',
        reporting_year: '2024',
        update: '',
        totalcases: '10',
        numtotal_last7: '1',
        ratecases_total: '1',
        numdeaths: '1',
        numdeaths_last7: '1',
        ratedeaths: '1',
        ratecases_last7: '1',
        ratedeaths_last7: '1',
        numtotal_last14: '1',
        numdeaths_last14: '1',
        ratetotal_last14: '1',
        ratedeaths_last14: '1',
        avgcases_last7: '1',
        avgincidence_last7: '1',
        avgdeaths_last7: '1',
        avgratedeaths_last7: '1',
      },
      {
        pruid: '59',
        prname: 'British Columbia',
        prnameFR: 'Colombie-Britannique',
        date: '2024-09-21',
        reporting_week: '38',
        reporting_year: '2024',
        update: '',
        totalcases: '8',
        numtotal_last7: '1',
        ratecases_total: '1',
        numdeaths: '1',
        numdeaths_last7: '1',
        ratedeaths: '1',
        ratecases_last7: '1',
        ratedeaths_last7: '1',
        numtotal_last14: '1',
        numdeaths_last14: '1',
        ratetotal_last14: '1',
        ratedeaths_last14: '1',
        avgcases_last7: '1',
        avgincidence_last7: '1',
        avgdeaths_last7: '1',
        avgratedeaths_last7: '1',
      },
    ]);
    fixture.componentInstance.onQuery('onta');
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Ontario');
    expect(text).not.toContain('British Columbia');
  });
});
