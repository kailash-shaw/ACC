import { Component, OnInit } from '@angular/core';
import { MenuController, LoadingController } from '@ionic/angular';

import { NetworkService, ConnectionStatus } from '../services/offline/network.service';


import { ApiService } from './../services/api.service';

import { Router, ActivatedRoute } from '@angular/router';


@Component( {
  selector: 'app-jobs',
  templateUrl: './category-job-history.page.html',
  styleUrls: ['./category-job-history.page.scss'],
} )
export class CategoryJobHistoryPage implements OnInit {
  jobsData: any = [];
  userInfo: any;

  url: any = 'category.php';
  // job_type: string;

  // localStorage.getItem( 'userInfo', user );
  constructor(
    private activatedRoute: ActivatedRoute,
    private menuCtrl: MenuController,
    private api: ApiService,
    private network: NetworkService,
    private loadingCtrl: LoadingController,
    private router: Router
  ) { }

  async ngOnInit() {
    await this.load();
  }

  async load() {

    /***:- Menu activator -:***/
    const auth = localStorage.getItem( 'authMenu' );

    this.userInfo = JSON.parse( localStorage.getItem( 'userInfo' ) );

    if ( auth === 'authenticated' ) {
      this.menuCtrl.enable( true, 'authenticated' );
    } else {
      this.menuCtrl.enable( true, 'unauthenticated' );
    }

    /***:- Load Jobs Data -:***/
    await this.listData();
  }

  async getJobsList() {
    await this.api.getApiData( `${this.url}?user_id=${this.userInfo.user_id}`, true ).then( async ( res: any ) => {

      this.jobsData = await res.detail;
    },
      err => alert( 'ngOnInit:=>' + JSON.stringify( err ) ) );
  }

  async listData() {

    await this.getJobsList();

    /*if ( this.network.getCurrentNetworkStatus()==ConnectionStatus.Offline ) {
      await this.getJobsList();
    } else {
      alert( 'You are offline.' );
    }*/

  }

  async rootRedirection( url ) {

    const loading = await this.loadingCtrl.create();
    await loading.present();


    localStorage.setItem( 'job_type', url );

    if ( this.router.navigate( ['/work-history/' + url] ) ) {
      await loading.dismiss();
    }



    /*if ( this.network.getCurrentNetworkStatus()==ConnectionStatus.Offline ) {
      const loading=await this.loadingCtrl.create();
      await loading.present();

      if ( this.router.navigate( ['/task-list/'+url] ) ) {
        await loading.dismiss();
      }
    } else {
      alert( 'You are offline' );
      return false;
    }*/
  }

  async ionRefresh( event ) {
    console.log( 'Begin async operation' );
    await this.listData();
    setTimeout( () => {
      console.log( 'Async operation has ended' );
      event.target.complete();
    }, 5000 );
  }

}
