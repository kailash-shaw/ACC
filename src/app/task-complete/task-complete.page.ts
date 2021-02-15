import {
  Component,
  OnInit,
} from '@angular/core';
import {
  AlertController,
  ModalController,
  Platform
} from '@ionic/angular';

import { ActivatedRoute } from '@angular/router';

import { StatusBar } from '@ionic-native/status-bar/ngx';


import { HelperService } from '../services/helper.service';
import { ApiService } from '../services/api.service';

import { NetworkService, ConnectionStatus } from '../services/offline/network.service';


@Component( {
  selector: 'app-task-complete',
  templateUrl: './task-complete.page.html',
  styleUrls: ['./task-complete.page.scss'],
} )
export class TaskCompletePage implements OnInit {
  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  task_detail_url: any='task_details.php?task_id=';

  job_type: any;
  task_id: any;
  file_count: any=0;
  jobDetail: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    public alertCtrl: AlertController,
    public modalController: ModalController,
    private api: ApiService,
    private platform: Platform,
    private statusBar: StatusBar,

  ) { }

  async ngOnInit() {
    await this.load();
  }

  async load() {

    this.platform.ready().then( () => {
      this.platform.backButton.subscribeWithPriority( 9999, () => {
        document.addEventListener( 'backbutton', function ( event ) {
          event.preventDefault();
          event.stopPropagation();
          console.log( 'hello' );
        }, false );
      } );
      this.statusBar.styleDefault();
    } );



    this.job_type=localStorage.getItem( 'job_type' );
    this.file_count=this.activatedRoute.snapshot.paramMap.get( 'file_count' );
    this.task_id=this.activatedRoute.snapshot.paramMap.get( 'task_id' );

    await this.getJobDetail();
  }


  async getJobDetail() {
    await this.api.getApiData( `${this.task_detail_url}${this.task_id}`, true ).then( async ( res: any ) => {
      this.jobDetail=await res.detail;
    },
      err => alert( 'ngOnInit:=>'+JSON.stringify( err ) ) );
  }
}
