import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { LoginCheckService } from './services/login-check.service';
import { CheckLoginService } from './services/check-login.service';

const routes: Routes=[
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    canActivate: [LoginCheckService],
    loadChildren: () => import( './login/login.module' ).then( m => m.LoginPageModule )
  },
  {
    path: 'phone-verify/:mobile',
    canActivate: [LoginCheckService],
    loadChildren: () => import( './phone-verify/phone-verify.module' ).then( m => m.PhoneVerifyPageModule )
  },
  {
    path: 'jobs',
    canActivate: [CheckLoginService],
    loadChildren: () => import( './jobs/jobs.module' ).then( m => m.JobsPageModule )
  },

  {
    path: 'task-list/:job_type',
    canActivate: [CheckLoginService],
    loadChildren: () => import( './task-list/task-list.module' ).then( m => m.TaskListPageModule )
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
    path: 'file-upload/:job_type',
    loadChildren: () => import( './file-upload/file-upload.module' ).then( m => m.FileUploadPageModule )
  },

  {
    path: 'folder/:id',
    loadChildren: () => import( './folder/folder.module' ).then( m => m.FolderPageModule )
  },
  {
    path: 'task-complete',
    loadChildren: () => import('./task-complete/task-complete.module').then( m => m.TaskCompletePageModule)
  }
];

@NgModule( {
  imports: [
    RouterModule.forRoot( routes, { preloadingStrategy: PreloadAllModules } )
  ],
  exports: [RouterModule]
} )
export class AppRoutingModule { }
