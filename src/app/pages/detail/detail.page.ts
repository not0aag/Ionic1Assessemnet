import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { StatusCasesComponent } from '../../components/status-cases/status-cases.component';
import { VaccineRecord } from '../../interface/vaccine-data.interface';
import { MessageService } from '../../services/message.service';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule, StatusCasesComponent],
})
export class DetailPage {
  detailData: VaccineRecord | null = null;
  customMessage: string = '';

  constructor(private router: Router, private messageService: MessageService) {
    const state = this.router.getCurrentNavigation()?.extras.state;
    if (state && state['record']) {
      this.detailData = state['record'];
    }
  }

  goBack() {
    this.router.navigate(['/tabs/tab2']);
  }

  sendCustomMessage() {
    if (this.customMessage.trim()) {
      this.messageService.sendMessage(this.customMessage);
      this.customMessage = '';
    }
  }
}
