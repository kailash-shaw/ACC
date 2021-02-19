import {
  Component,
  OnInit,
} from '@angular/core';
import {
  AlertController, LoadingController
} from '@ionic/angular';

import { Router, ActivatedRoute } from '@angular/router';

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
    private api: ApiService,
    private router: Router,
    private network: NetworkService,
    private loadingCtrl: LoadingController,

  ) { }

  async ngOnInit() {
    await this.load();
  }

  async load() {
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
}
