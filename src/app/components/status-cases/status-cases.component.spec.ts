import { Component, OnInit, OnDestroy } from '@angular/core';
import { DataService } from '../../services/data.service';
import { Subscription } from 'rxjs';
import { VaccineRecord } from '../../interface/vaccine-data.interface';

interface StatusData {
  total_doses: number;
  total_vaccinated: number;
  daily_doses: number;
}

@Component({
  selector: 'app-status-cases',
  templateUrl: './status-cases.component.html',
  styleUrls: ['./status-cases.component.scss'],
})
export class StatusCasesComponent implements OnInit, OnDestroy {
  statusData: StatusData | null = null;
  latestDate: string = '';
  private subscription: Subscription | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.subscription = this.dataService.asObserver_vaccine.subscribe({
      next: (data: VaccineRecord[]) => {
        if (data && data.length > 0) {
          const latestData = data[data.length - 1];
          this.statusData = {
            total_doses: latestData.total_doses_administered,
            total_vaccinated: latestData.total_individuals_fully_vaccinated,
            daily_doses: latestData.previous_day_total_doses_administered,
          };
          this.latestDate = latestData.report_date;
        }
      },
      error: (err) => {
        console.error('Error loading vaccine data:', err);
      },
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}
