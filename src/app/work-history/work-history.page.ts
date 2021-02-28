import {
  Component, OnInit, ViewChild,
  ElementRef, Renderer2
} from '@angular/core';
import { MenuController, LoadingController, Platform } from '@ionic/angular';

import { NetworkService, ConnectionStatus } from '../services/offline/network.service';


import { ApiService } from './../services/api.service';

import { Router, ActivatedRoute } from '@angular/router';
import { FormGroup, FormControl } from '@angular/forms';

import dateFormat from 'date-and-time';


@Component( {
  selector: 'app-work-history',
  templateUrl: './work-history.page.html',
  styleUrls: ['./work-history.page.scss'],
} )
export class WorkHistoryPage implements OnInit {

  @ViewChild( 'myModal', { read: ElementRef } ) modalBox: ElementRef;

  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  jobsData: any;
  userInfo: any;

  url: any='history.php';

  job_type: any;
  user_id: any;
  task_heading: any;

  isItemAvailable=false;
  // range: any;

  range=new FormGroup( {
    start: new FormControl(),
    end: new FormControl()
  } );


  date_err=false;

  fromDate: any;
  toDate: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private menuCtrl: MenuController,
    private api: ApiService,
    private network: NetworkService,
    private loadingCtrl: LoadingController,
    private router: Router,
    private renderer: Renderer2
  ) { }


  async ngOnInit() {
    await this.load();
  }

  async load() {

    this.job_type=this.activatedRoute.snapshot.paramMap.get( 'job_type' );
    this.user_id=localStorage.getItem( "user_id" );

    this.task_heading=this.job_type;

    /***:- Menu activator -:***/
    var auth=localStorage.getItem( "authMenu" );

    this.userInfo=JSON.parse( localStorage.getItem( "userInfo" ) );

    if ( auth=='authenticated' ) {
      this.menuCtrl.enable( true, 'authenticated' );
    } else {
      this.menuCtrl.enable( true, 'unauthenticated' );
    }

    /***:- Load Jobs Data -:***/
    await this.listData();
  }

  async getJobsList() {
    await this.api.getApiData( `${this.url}?user_id=${this.user_id}`, true ).then( async ( res: any ) => {
      // console.log( 'resres', res );
      this.jobsData=await res.detail;

    },
      err => alert( 'ngOnInit:=>'+JSON.stringify( err ) ) );
  }

  async listData() {
    if ( this.network.getCurrentNetworkStatus()!=ConnectionStatus.Offline ) {
      await this.getJobsList();
    } else {
      alert( 'You are offline.' );
    }

  }

  async rootRedirection( url ) {
    if ( this.network.getCurrentNetworkStatus()!=ConnectionStatus.Offline ) {
      const loading=await this.loadingCtrl.create();
      await loading.present();
      if ( this.router.navigate( ['/task-detail/'+url] ) ) {
        await loading.dismiss();
      }
    } else {
      alert( 'You are offline' );
      return false;
    }
  }


  getItems( ev: any ) {

    // set val to the value of the searchbar
    const val=ev.target.value;

    // if the value is an empty string don't filter the items
    if ( val&&val.trim()!=='' ) {
      this.jobsData=this.jobsData.filter( ( item ) => {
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


  async onChangeEvent( event ) {

    if ( this.range.value.start&&this.range.value.end ) {
      let start_date=this.changeDateFormat( this.range.value.start );
      let end_date=this.changeDateFormat( this.range.value.end );


      await this.api.getApiData( `${this.url}?user_id=${this.user_id}&start_date=${start_date}&end_date=${end_date}`, true ).then( async ( res: any ) => {


        if ( res.status ) {
          this.jobsData=await res.detail;
        } else {
          this.jobsData=[];
        }


        if ( this.jobsData.length==0 ) {
          this.isItemAvailable=true;
        } else {
          this.isItemAvailable=false;
        }

      },
        err => alert( 'ngOnInit:=>'+JSON.stringify( err ) ) );
    }

  }


  changeDateFormat( date=new Date(), format='DD-MM-YYYY' ) {
    if ( date ) {
      date=dateFormat.format( date, format );
    }
    return date;
  }



  async ionRefresh( event ) {
    // console.log( 'Begin async operation' );
    await this.listData();
    setTimeout( () => {
      // console.log( 'Async operation has ended' );
      event.target.complete();
    }, 5000 );
  }







  async filterDate() {
    this.renderer.setStyle( this.modalBox.nativeElement, 'display', 'block' );
  }

  async resetFilter() {
    this.toDate='';
    this.fromDate='';
    await this.listData();
  }

  /****:- comment added -:****/
  async dateAdded( fromDate, toDate ) {

    console.log( fromDate, toDate );
    const today=new Date( fromDate );
    const yesterday=new Date( toDate );

    // dateFormat.subtract( today, yesterday ).toDays();

    let miliSecond=dateFormat.subtract( yesterday, today ).toMilliseconds();

    if ( this.convertMS( miliSecond )>180 ) {
      this.date_err=true;
      return 0;
    }

    // if ( this.range.value.start&&this.range.value.end ) {
    let start_date=this.changeDateFormat( today );
    let end_date=this.changeDateFormat( yesterday );


    await this.api.getApiData( `${this.url}?user_id=${this.user_id}&start_date=${start_date}&end_date=${end_date}`, true ).then( async ( res: any ) => {


      if ( res.status ) {
        this.jobsData=await res.detail;
      } else {
        this.jobsData=[];
      }


      if ( this.jobsData.length==0 ) {
        this.isItemAvailable=true;
      } else {
        this.isItemAvailable=false;
      }

    },
      err => alert( 'ngOnInit:=>'+JSON.stringify( err ) ) );
    // }

    this.renderer.setStyle( this.modalBox.nativeElement, 'display', 'none' );

  }

  /***:- Close model  -:***/
  closeModel() {
    this.renderer.setStyle( this.modalBox.nativeElement, 'display', 'none' );
  }


  convertMS( milliseconds ) {
    var day, hour, minute, seconds;
    seconds=Math.floor( milliseconds/1000 );
    minute=Math.floor( seconds/60 );
    seconds=seconds%60;
    hour=Math.floor( minute/60 );
    minute=minute%60;
    day=Math.floor( hour/24 );
    hour=hour%24;
    /* return {
       day: day,
       hour: hour,
       minute: minute,
       seconds: seconds
     };*/

    return day;
  }
}
