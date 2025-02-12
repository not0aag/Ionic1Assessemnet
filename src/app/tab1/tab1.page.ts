import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { KeyUpdatesComponent } from '../components/key-updates/key-updates.component';
import { StatusCasesComponent } from '../components/status-cases/status-cases.component';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    KeyUpdatesComponent,
    StatusCasesComponent,
  ],
})
export class Tab1Page {
  constructor() {}
}
