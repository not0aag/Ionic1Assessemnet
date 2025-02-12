import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { CanadaRecord } from '../interface/canada-data.interface';
import { VaccineRecord } from '../interface/vaccine-data.interface';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private canadaData = new BehaviorSubject<CanadaRecord[]>([]);
  private vaccineData = new BehaviorSubject<VaccineRecord[]>([]);

  asObserver_canada = this.canadaData.asObservable();
  asObserver_vaccine = this.vaccineData.asObservable();

  constructor(private http: HttpClient) {
    this.loadCanadaData();
    this.loadVaccineData();
  }

  private loadCanadaData() {
    this.http.get<CanadaRecord[]>('assets/data/canada-data.json').subscribe({
      next: (data: CanadaRecord[]) => {
        const sortedData = data.sort((a, b) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        const latestData = sortedData.filter(
          (record) => record.prname === 'Canada'
        );
        this.canadaData.next(latestData);
      },
      error: (error: Error) => {
        console.error('Error loading Canada data:', error);
        this.canadaData.next([]);
      },
    });
  }

  private loadVaccineData() {
    this.http
      .get<VaccineRecord[]>('assets/data/ontario-vaccine.json')
      .subscribe({
        next: (data: VaccineRecord[]) => {
          this.vaccineData.next(data);
        },
        error: (error: Error) => {
          console.error('Error loading vaccine data:', error);
          this.vaccineData.next([]);
        },
      });
  }
}
