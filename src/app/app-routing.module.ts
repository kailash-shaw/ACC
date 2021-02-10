import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes=[
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadChildren: () => import( './login/login.module' ).then( m => m.LoginPageModule )
  },

  {
    path: 'help',
    loadChildren: () => import( './help/help.module' ).then( m => m.HelpPageModule )
  },
  {
    path: 'about-us',
    loadChildren: () => import( './about-us/about-us.module' ).then( m => m.AboutUsPageModule )
  },
  {
    path: 'jobs',
    loadChildren: () => import( './jobs/jobs.module' ).then( m => m.JobsPageModule )
  },
  {
    path: 'phone-verify',
    loadChildren: () => import( './phone-verify/phone-verify.module' ).then( m => m.PhoneVerifyPageModule )
  },

  {
    path: 'folder/:id',
    loadChildren: () => import( './folder/folder.module' ).then( m => m.FolderPageModule )
  },
  {
    path: 'task-list',
    loadChildren: () => import('./task-list/task-list.module').then( m => m.TaskListPageModule)
  }
];

@NgModule( {
  imports: [
    RouterModule.forRoot( routes, { preloadingStrategy: PreloadAllModules } )
  ],
  exports: [RouterModule]
} )
export class AppRoutingModule { }
