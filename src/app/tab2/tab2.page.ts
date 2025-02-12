import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DataService } from '../services/data.service';
import { Router } from '@angular/router';
import { VaccineRecord } from '../interface/vaccine-data.interface';
import { StatusCasesComponent } from '../components/status-cases/status-cases.component';
import { MessageService } from '../services/message.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, StatusCasesComponent],
})
export class Tab2Page implements OnInit {
  vaccineRecords: VaccineRecord[] = [];
  message: string = '';

  constructor(
    private dataService: DataService,
    private router: Router,
    private messageService: MessageService
  ) {
    this.messageService.getMessage().subscribe((msg: string) => {
      this.message = msg;
    });
  }

  ngOnInit() {
    this.dataService.asObserver_vaccine.subscribe({
      next: (data: VaccineRecord[]) => {
        if (data) {
          this.vaccineRecords = data;
        }
      },
    });
  }

  viewDetails(record: VaccineRecord) {
    this.router.navigate(['/detail'], { state: { record } });
  }
}
