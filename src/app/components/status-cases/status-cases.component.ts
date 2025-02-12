import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DataService } from '../../services/data.service';
import { StatusData } from '../../interface/covid-data.interface';
import { VaccineRecord } from '../../interface/vaccine-data.interface';

@Component({
  selector: 'app-status-cases',
  templateUrl: './status-cases.component.html',
  styleUrls: ['./status-cases.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class StatusCasesComponent implements OnInit {
  statusData: StatusData | null = null;
  latestDate: string = '';

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.dataService.asObserver_vaccine.subscribe({
      next: (data: VaccineRecord[]) => {
        if (data?.length) {
          const latestData = data[data.length - 1];
          this.statusData = {
            total_doses: latestData.total_doses_administered || 0,
            total_vaccinated:
              latestData.total_individuals_fully_vaccinated || 0,
            daily_doses: latestData.previous_day_total_doses_administered || 0,
          };
          this.latestDate = latestData.report_date;
        }
      },
      error: (error) => console.error('Error loading vaccine data:', error),
    });
  }
}
