import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DataService } from '../../services/data.service';
import { CanadaRecord } from '../../interface/canada-data.interface';

@Component({
  selector: 'app-key-updates',
  templateUrl: './key-updates.component.html',
  styleUrls: ['./key-updates.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class KeyUpdatesComponent implements OnInit {
  canadaData: CanadaRecord | null = null;
  lastUpdated: string | null = null;

  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.dataService.asObserver_canada.subscribe((data: CanadaRecord[]) => {
      if (data && data.length > 0) {
        this.canadaData = data[0];
        this.lastUpdated = data[0].date;
      }
    });
  }

  getTotalCases(): string {
    return this.canadaData?.totalcases || '0';
  }
}
