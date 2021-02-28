import {
  Component,
  OnInit
} from '@angular/core';
import {
  AlertController,
  ModalController
} from '@ionic/angular';

import { ImageViewerComponent } from '../shared/components/image-viewer/image-viewer.component';
import { Router, ActivatedRoute } from '@angular/router';

import { ApiService } from '../services/api.service';

@Component( {
  selector: 'app-task-detail',
  templateUrl: './task-detail.page.html',
  styleUrls: ['./task-detail.page.scss'],
} )
export class TaskDetailPage implements OnInit {

  res: any;

  url: any='item_list.php';

  task_detail_url: any='task_details.php?task_id=';

  task_id: any;
  job_type: any;

  jobDetail: any;


  fullData: any;

  userInfo: any;

  sync: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    public alertCtrl: AlertController,
    public modalController: ModalController,
    private api: ApiService
  ) { }

  async ngOnInit() {
    await this.load();
  }

  async load() {
    this.task_id=this.activatedRoute.snapshot.paramMap.get( 'task_id' );

    this.userInfo=JSON.parse( localStorage.getItem( "userInfo" ) );
    this.job_type=localStorage.getItem( "job_type" );

    this.fullData=[];

    await this.getJobDetail();
    await this.listData();
  }


  async getJobDetail() {
    await this.api.getApiData( `${this.task_detail_url}${this.task_id}`, true ).then( async ( res: any ) => {
      this.jobDetail=await res.detail;
    },
      err => console.log( 'ngOnInit:=>'+JSON.stringify( err ) ) );
  }

  async picZoom( src: string, note: string ) {
    const modal=await this.modalController.create( {
      component: ImageViewerComponent,
      componentProps: {
        imgSource: src,
        imgTitle: note,
        imgDescription: src
      },
      cssClass: 'modal-fullscreen',
      keyboardClose: true,
      showBackdrop: true
    } );

    return await modal.present();
  }


  async getJobsList() {
    await this.api.getApiData( `${this.url}?task_id=${this.task_id}`, true ).then( async ( res: any ) => {
      console.log( 'resres', res );
      this.fullData=await res.detail;
    },
      err => alert( 'ngOnInit:=>'+JSON.stringify( err ) ) );
  }


  async listData() {
    await this.getJobsList();
  }

}
