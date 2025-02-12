import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { DataService } from '../services/data.service';

@NgModule({
  imports: [CommonModule, IonicModule],
  exports: [CommonModule, IonicModule],
  providers: [DataService],
})
export class ComponentsModule {}
