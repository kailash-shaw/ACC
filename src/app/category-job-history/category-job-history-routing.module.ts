import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CategoryJobHistoryPage } from './category-job-history.page';

const routes: Routes = [
  {
    path: '',
    component: CategoryJobHistoryPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CategoryJobHistoryPageRoutingModule {}
