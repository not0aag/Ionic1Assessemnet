import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  Observable,
  Subject,
  catchError,
  concat,
  map,
  merge,
  of,
  shareReplay,
  switchMap,
} from 'rxjs';
import { LoadState } from '../models/app.models';
import { CanadaRecord, RegionSnapshot } from '../models/canada.models';
import { OntarioCaseSnapshot, OntarioCasesPayload } from '../models/ontario.models';
import { VaccineRecord, VaccineSnapshot } from '../models/vaccine.models';
import { mapCanadaRecords } from '../mappers/canada.mapper';
import { mapOntarioPayload } from '../mappers/ontario.mapper';
import { mapVaccineRecords } from '../mappers/vaccine.mapper';

const CANADA_URL = 'assets/data/canada-data.json';
const ONTARIO_URL = 'assets/data/ontario-cases.json';
const VACCINE_URL = 'assets/data/ontario-vaccine.json';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private readonly canadaReload = new Subject<void>();
  private readonly ontarioReload = new Subject<void>();
  private readonly vaccineReload = new Subject<void>();

  readonly canadaState$: Observable<LoadState<RegionSnapshot[]>> = merge(
    of(undefined),
    this.canadaReload
  ).pipe(
    switchMap(() =>
      this.loadDataset(
        CANADA_URL,
        (payload: CanadaRecord[]) => mapCanadaRecords(payload),
        'Unable to load Canada surveillance data.'
      )
    ),
    shareReplay({ bufferSize: 1, refCount: false })
  );

  readonly ontarioState$: Observable<LoadState<OntarioCaseSnapshot[]>> = merge(
    of(undefined),
    this.ontarioReload
  ).pipe(
    switchMap(() =>
      this.loadDataset(
        ONTARIO_URL,
        (payload: OntarioCasesPayload) => mapOntarioPayload(payload),
        'Unable to load Ontario case data.'
      )
    ),
    shareReplay({ bufferSize: 1, refCount: false })
  );

  readonly vaccineState$: Observable<LoadState<VaccineSnapshot[]>> = merge(
    of(undefined),
    this.vaccineReload
  ).pipe(
    switchMap(() =>
      this.loadDataset(
        VACCINE_URL,
        (payload: VaccineRecord[]) => mapVaccineRecords(payload),
        'Unable to load Ontario vaccination data.'
      )
    ),
    shareReplay({ bufferSize: 1, refCount: false })
  );

  constructor(private readonly http: HttpClient) {}

  retryCanada(): void {
    this.canadaReload.next();
  }

  retryOntario(): void {
    this.ontarioReload.next();
  }

  retryVaccine(): void {
    this.vaccineReload.next();
  }

  private loadDataset<TPayload, TRow>(
    url: string,
    mapper: (payload: TPayload) => TRow[],
    errorMessage: string
  ): Observable<LoadState<TRow[]>> {
    const loading: LoadState<TRow[]> = {
      status: 'loading',
      data: [],
      error: null,
    };

    return concat(
      of(loading),
      this.http.get<TPayload>(url).pipe(
        map((payload) => ({
          status: 'ready' as const,
          data: mapper(payload),
          error: null,
        })),
        catchError(() =>
          of({
            status: 'error' as const,
            data: [] as TRow[],
            error: errorMessage,
          })
        )
      )
    );
  }
}
