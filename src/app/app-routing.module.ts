import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { LoginCheckService } from './services/login-check.service';
import { CheckLoginService } from './services/check-login.service';

const routes: Routes = [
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
    path: 'file-upload/:task_id',
    canActivate: [CheckLoginService],
    loadChildren: () => import( './file-upload/file-upload.module' ).then( m => m.FileUploadPageModule )
  },

  {
    path: 'task-complete/:task_id/:file_count',
    canActivate: [CheckLoginService],
    loadChildren: () => import( './task-complete/task-complete.module' ).then( m => m.TaskCompletePageModule )
  },
  {
    path: 'task-detail/:task_id',
    loadChildren: () => import( './task-detail/task-detail.module' ).then( m => m.TaskDetailPageModule )
  },
  {
    path: 'profile-update',
    loadChildren: () => import( './profile-update/profile-update.module' ).then( m => m.ProfileUpdatePageModule )
  },
  {
    path: 'work-history/:job_type',
    canActivate: [CheckLoginService],
    loadChildren: () => import( './work-history/work-history.module' ).then( m => m.WorkHistoryPageModule )
  },

  {
    path: 'folder/:id',
    loadChildren: () => import( './folder/folder.module' ).then( m => m.FolderPageModule )
  },
  {
    path: 'password-changed',
    loadChildren: () => import( './password-changed/password-changed.module' ).then( m => m.PasswordChangedPageModule )
  },
  {
    path: 'category-job-history',
    loadChildren: () => import( './category-job-history/category-job-history.module' ).then( m => m.CategoryJobHistoryPageModule )
  },


];

@NgModule( {
  imports: [
    RouterModule.forRoot( routes, { preloadingStrategy: PreloadAllModules } )
  ],
  exports: [RouterModule]
} )
export class AppRoutingModule { }
