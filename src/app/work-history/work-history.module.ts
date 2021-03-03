import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WorkHistoryPageRoutingModule } from './work-history-routing.module';

import { WorkHistoryPage } from './work-history.page';

// import { MaterialModule } from '../modules/material.module';
// import { MAT_FORM_FIELD_DEFAULT_OPTIONS } from '@angular/material/form-field';

import { CalendarModule } from 'ion2-calendar';


@NgModule( {
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    WorkHistoryPageRoutingModule,
    CalendarModule
  ],
  declarations: [WorkHistoryPage],
  providers: [
  ]
} )
export class WorkHistoryPageModule { }
