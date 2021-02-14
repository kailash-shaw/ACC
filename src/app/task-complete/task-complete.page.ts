import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
  Renderer2,
  ChangeDetectorRef
} from '@angular/core';
import {
  ActionSheetController,
  Platform,
  ToastController,
  LoadingController,
  AlertController,
  ModalController
} from '@ionic/angular';

import {
  HttpClient,
  HttpHeaders,
  HttpErrorResponse
} from '@angular/common/http';
import { ImageViewerComponent } from '../shared/components/image-viewer/image-viewer.component';
import { ActivatedRoute } from '@angular/router';
import {
  Camera,
  CameraOptions,
  PictureSourceType
} from '@ionic-native/camera/ngx';
import { File, FileEntry } from '@ionic-native/file/ngx';
import { WebView } from '@ionic-native/ionic-webview/ngx';
import { Storage } from '@ionic/storage';
import { FilePath } from '@ionic-native/file-path/ngx';

import { finalize } from 'rxjs/operators';

const STORAGE_KEY='acc_images';

const httpOptions={
  headers: new HttpHeaders( {
    'Cache-Control':
      'no-cache, no-store, must-revalidate, post-check=0, pre-check=0',
    Pragma: 'no-cache',
    Expires: '0'
  } )
};
// import { DomSanitizer } from '@angular/platform-browser';
import { HelperService } from '../services/helper.service';
import { ApiService } from '../services/api.service';


// import { MasterDataService } from '../services/offline/master-data.service';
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

  fullData: any;
  job_type: any;
  task_id: any;
  file_count: any=0;
  jobDetail: any;


  typeId: any;
  pageTitle: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: ActivatedRoute,
    public alertCtrl: AlertController,
    public modalController: ModalController,
    private api: ApiService
  ) { }

  async ngOnInit() {
    await this.load();
  }

  async load() {
    this.fullData=[];

    this.job_type=localStorage.getItem( 'job_type' );
    this.file_count=this.activatedRoute.snapshot.paramMap.get( 'file_count' );
    this.task_id=this.activatedRoute.snapshot.paramMap.get( 'task_id' );

    await this.getJobDetail();
  }


  async getJobDetail() {
    await this.api.getApiData( `${this.task_detail_url}${this.task_id}`, true ).then( async ( res: any ) => {
      // console.log( 'resres', res );

      this.jobDetail=await res.detail;


    },
      err => alert( 'ngOnInit:=>'+JSON.stringify( err ) ) );
  }



}
