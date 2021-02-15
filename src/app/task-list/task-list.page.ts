import { Component, OnInit } from '@angular/core';
import { MenuController, LoadingController, Platform } from '@ionic/angular';

import { NetworkService, ConnectionStatus } from '../services/offline/network.service';


import { ApiService } from './../services/api.service';

import { Router, ActivatedRoute } from '@angular/router';


@Component( {
  selector: 'app-task-list',
  templateUrl: './task-list.page.html',
  styleUrls: ['./task-list.page.scss'],
} )
export class TaskListPage implements OnInit {
  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  jobsData: any;
  userInfo: any;

  url: any='task_list.php';

  job_type: any;
  user_id: any;
  task_heading: any;

  isItemAvailable=false;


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

    this.job_type=this.activatedRoute.snapshot.paramMap.get( 'job_type' );
    this.user_id=localStorage.getItem( "user_id" );

    this.task_heading=this.job_type;

    /***:- Menu activator -:***/
    this.userInfo=JSON.parse( localStorage.getItem( "userInfo" ) );

    var auth=localStorage.getItem( "authMenu" );
    if ( auth=='authenticated' ) {
      this.menuCtrl.enable( true, 'authenticated' );
    } else {
      this.menuCtrl.enable( true, 'unauthenticated' );
    }

    /***:- Load Jobs Data -:***/
    await this.listData();
  }

  async getJobsList() {
    await this.api.getApiData( `${this.url}?user_id=${this.user_id}&media_type=${this.job_type}`, true ).then( async ( res: any ) => {
      console.log( 'resres', res );

      // this.isItemAvailable=true;
      this.jobsData=await res.detail;


      // if ( this.jobsData.length==0 ) {
      //   this.isItemAvailable=true;
      // } else {
      //   this.isItemAvailable=false;
      // }
      // console.log( 'this.jobsDatathis.jobsData', this.jobsData );

    },
      err => alert( 'ngOnInit:=>'+JSON.stringify( err ) ) );
  }

  async listData() {

    await this.getJobsList();
    /*if ( this.network.getCurrentNetworkStatus()!=ConnectionStatus.Offline ) {
      await this.getJobsList();
    } else {
      alert( 'You are offline.' );
    }*/

  }

  async rootRedirection( url ) {


    const loading=await this.loadingCtrl.create();
    await loading.present();
    this.router
      .navigate( ['/file-upload/'+url] )
      .then( async () => {
        await loading.dismiss();
      } );

    /*if ( this.network.getCurrentNetworkStatus()!=ConnectionStatus.Offline ) {
      const loading=await this.loadingCtrl.create();
      await loading.present();
      if ( this.router.navigate( ['/file-upload/'+url] ) ) {
        await loading.dismiss();
      }
    } else {
      alert( 'You are offline' );
      return false;
    }*/
  }


  getItems( ev: any ) {


    // Reset items back to all of the items
    // this.listData();

    // set val to the value of the searchbar
    const val=ev.target.value;
    console.log( 'valvalval', val );

    // if the value is an empty string don't filter the items
    if ( val&&val.trim()!=='' ) {
      this.jobsData=this.jobsData.filter( ( item ) => {

        console.log( item.task_heading.toLowerCase() );
        console.log( item.task_heading.toLowerCase().indexOf( val.toLowerCase() )>-1 );

        return ( item.task_heading.toLowerCase().indexOf( val.toLowerCase() )>-1 );
      } );

      if ( this.jobsData.length==0 ) {
        this.isItemAvailable=true;
      } else {
        this.isItemAvailable=false;
      }

    } else {
      this.listData();
      this.isItemAvailable=false;
    }



  }



  async ionRefresh( event ) {
    await this.listData();
    setTimeout( () => {
      event.target.complete();
    }, 5000 );
  }


}
