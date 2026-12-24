import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatusCasesComponent } from './status-cases.component';

describe('StatusCasesComponent', () => {
  let fixture: ComponentFixture<StatusCasesComponent>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatusCasesComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(StatusCasesComponent);
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    http.verify();
  });

  it('shows Ontario case labels rather than vaccine labels', () => {
    const req = http.expectOne('assets/data/ontario-cases.json');
    req.flush({
      fields: [
        { id: '_id', type: 'int' },
        { id: 'Reported Date', type: 'timestamp' },
        { id: 'Confirmed Positive', type: 'numeric' },
        { id: 'Resolved', type: 'numeric' },
        { id: 'Deaths', type: 'numeric' },
        { id: 'Deaths_New_Methodology', type: 'numeric' },
        { id: 'Total Cases', type: 'numeric' },
        { id: 'Number of patients hospitalized with COVID-19', type: 'numeric' },
        { id: 'Number of patients in ICU due to COVID-19', type: 'numeric' },
        {
          id: 'Number of patients in ICU on a ventilator due to COVID-19',
          type: 'numeric',
        },
      ],
      records: [
        [1, '2023-04-04T00:00:00', 10, 80, null, 5, 100, 8, 2, 1],
      ],
    });
    fixture.detectChanges();

    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Ontario status of cases');
    expect(text).toContain('Total cases');
    expect(text).toContain('Resolved');
    expect(text).toContain('Deaths');
    expect(text).not.toContain('Total doses');
  });
});
