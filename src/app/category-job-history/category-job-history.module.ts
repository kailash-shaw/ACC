import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CategoryJobHistoryPageRoutingModule } from './category-job-history-routing.module';

import { CategoryJobHistoryPage } from './category-job-history.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CategoryJobHistoryPageRoutingModule
  ],
  declarations: [CategoryJobHistoryPage]
})
export class CategoryJobHistoryPageModule {}
