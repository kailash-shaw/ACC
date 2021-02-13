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
  selector: 'app-file-upload',
  templateUrl: './file-upload.page.html',
  styleUrls: ['./file-upload.page.scss'],
} )
export class FileUploadPage implements OnInit {
  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };

  slideOpts={
    initialSlide: 0,
    speed: 400
  };

  validateSubmitBtn=true;

  url: any='task_list.php';

  job_type: any;


  /***:- file upload var  -:***/
  @ViewChild( 'myModal', { read: ElementRef } ) modalBox: ElementRef;
  @ViewChild( 'picNotes', { read: ElementRef } ) picNotes: ElementRef;



  images=[];
  public items: any=[];
  intItems: any=[];
  public pics: any=[];

  icon='';
  comments='';
  picSrc='';
  picNote='';
  currentIndex: any=null;

  caseId: any=localStorage.getItem( 'case_id' );
  inspId: any=localStorage.getItem( 'insp_id' );
  typeId: any;
  typeName: any;
  pageTitle: any;
  questionId: any=localStorage.getItem( 'question_id' );
  timestmp: any=+new Date();

  quest: any;
  fullData: any;

  postData=[];
  postImage=[];
  catIndex: any;
  accordianCategoryTab='Interior';

  arrLen: any;
  incrLen: any;
  incrImg: any=0;
  arrImg: any;
  offlineQuest: any=[];

  sync: any;
  syncOfflineData=false;
  compltStatus='1';

  constructor(

    private activatedRoute: ActivatedRoute,
    private router: ActivatedRoute,

    private network: NetworkService,
    // private data: MasterDataService,

    public alertCtrl: AlertController,
    private loadingCtrl: LoadingController,
    public modalController: ModalController,
    // private helperService: HelperService,
    private api: ApiService,
    private renderer: Renderer2,

    private camera: Camera,
    private file: File,
    private http: HttpClient,
    private webview: WebView,
    private actionSheetController: ActionSheetController,
    private toastController: ToastController,
    private storage: Storage,
    private plt: Platform,
    private loadingController: LoadingController,
    private ref: ChangeDetectorRef,
    private filePath: FilePath
  ) { }

  async ngOnInit() {
    await this.load();
  }

  async load() {
    this.job_type=this.activatedRoute.snapshot.paramMap.get( 'job_type' );

    this.images=[];
    /*this.fullData=[{
      image_path: "../../assets/img1.png",
      name: "file1",
      width: "",
      height: "",
      length: "ft"
    },
    {
      image_path: "../../assets/img1.png",
      name: "file2",
      width: "",
      height: "",
      length: "ft"
    },
    {
      image_path: "../../assets/img1.png",
      name: "file3",
      width: "",
      height: "",
      length: "ft"
    }];*/

    this.fullData=[];

    this.items=[{ expanded: false }];
    this.intItems=[{ expanded: true }];
    await this.router.paramMap.subscribe( ( typeID: any ) => {
      this.typeId=typeID.params.typeId;
      this.pageTitle=typeID.params.pageTitle;
    } );

    /*******:- upload section -:********/
    /*if ( this.network.getCurrentNetworkStatus()==ConnectionStatus.Offline ) {
      this.plt.ready().then( async () => {
        this.sync=0;
        // await this.getOfflineQuestList();
      } );
    }*/
  }

  pathForImage( img ) {
    if ( img===null ) {
      return '';
    } else {
      const converted=this.webview.convertFileSrc( img );
      return converted;
    }
  }

  async presentToast( text ) {
    const toast=await this.toastController.create( {
      message: text,
      position: 'bottom',
      duration: 3000
    } );
    toast.present();
  }

  /***:- select images -:****/
  async selectImage() {
    const actionSheet=await this.actionSheetController.create( {
      header: 'Select Image source',
      buttons: [
        {
          text: 'Load from Library',
          handler: () => {
            this.takePicture( this.camera.PictureSourceType.PHOTOLIBRARY );
          }
        },
        {
          text: 'Use Camera',
          handler: () => {

            this.takePicture( this.camera.PictureSourceType.CAMERA );

          }
        },
        {
          text: 'Cancel',
          role: 'cancel'
        }
      ]
    } );
    await actionSheet.present();
  }

  takePicture( sourceType: PictureSourceType ) {
    // sourceType : this.camera.PictureSourceType.CAMERA,
    const options: CameraOptions={
      quality: 10,
      sourceType,
      saveToPhotoAlbum: false,
      correctOrientation: true
    };

    this.camera.getPicture( options ).then( imagePath => {
      if ( this.plt.is( 'android' )&&sourceType===this.camera.PictureSourceType.PHOTOLIBRARY ) {
        this.filePath.resolveNativePath( imagePath ).then( filePath => {
          const correctPath=filePath.substr( 0, filePath.lastIndexOf( '/' )+1 );
          const currentName=imagePath.substring(
            imagePath.lastIndexOf( '/' )+1,
            imagePath.lastIndexOf( '?' )
          );
          const d=+new Date(),
            newFileName=d+'.jpg';
          this.copyFileToLocalDir(
            correctPath,
            currentName,
            newFileName
          );
        } );
      } else {
        const currentName=imagePath.substr( imagePath.lastIndexOf( '/' )+1 );
        const correctPath=imagePath.substr( 0, imagePath.lastIndexOf( '/' )+1 );
        const d=+new Date(),
          newFileName=d+'.jpg';
        this.copyFileToLocalDir( correctPath, currentName, newFileName );
      }
    } );
  }
  copyFileToLocalDir( namePath, currentName, newFileName ) {
    this.file
      .copyFile( namePath, currentName, this.file.dataDirectory, newFileName )
      .then(
        success => {
          this.updateStoredImages( newFileName );
        },
        err => {
          alert( 'Error while storing file.'+JSON.stringify( err ) );
          this.presentToast( 'Error while storing file.' );
        }
      );
  }


  async updateStoredImages( name ) {
    this.storage.get( STORAGE_KEY ).then( async images => {
      const arr=JSON.parse( images );
      if ( !arr ) {
        const newImages=[name];
        this.storage.set( STORAGE_KEY, JSON.stringify( newImages ) );
      } else {
        arr.push( name );
        this.storage.set( STORAGE_KEY, JSON.stringify( arr ) );
      }

      const filePath=this.file.dataDirectory+name;
      const resPath=this.pathForImage( filePath );

      const newEntry={
        name,
        image_path: resPath,
        width: '',
        height: '',
        length: 'ft',
        filePath
      };


      // this.fullData=[newEntry, ...this.fullData];

      this.fullData.push( newEntry );
      this.checkEmptyValue();
      this.ref.detectChanges(); // trigger change detection cycle
    } );
  }

  async startUpload1() {
    this.incrLen=0;
    this.arrLen=this.postImage.length;
    await this.uploadImageData();
  }

  /***:- post api data -:***/
  async startUpload() {

    this.incrLen=0;
    this.arrLen=this.fullData.length;
    // await this.uploadImageData();
    const loading=await this.loadingCtrl.create();
    await loading.present();
    return new Promise( async ( resolve, reject ) => {

      await this.uploadImageData();
      await loading.dismiss();
      return resolve( true );

    } );
  }



  async uploadImageData() {
    if ( this.incrLen<this.arrLen ) {
      // const quest=this.postImage[this.incrLen];
      // this.arrImg=this.fullData.length;

      const imgEntry=this.fullData[this.incrImg];

      await this.file
        .resolveLocalFilesystemUrl( imgEntry.filePath )
        .then( async entry => {
          await ( entry as FileEntry ).file( async file => {
            const reader=new FileReader();
            const imgData=new FormData();
            reader.onloadend=async () => {
              const imgBlob=new Blob( [reader.result], {
                type: file.type
              } );
              imgData.append( 'file', imgBlob, file.name );
              imgData.append( 'width', imgEntry.width );
              imgData.append( 'height', imgEntry.height );
              imgData.append( 'length', imgEntry.length );
            };
            reader.readAsArrayBuffer( file );
            const loading=await this.loadingController.create();
            await loading.present();
            await this.http
              .post(
                'http://ez-inspect.com/api/uploadimg',
                imgData,
                httpOptions
              )
              .pipe(
                finalize( () => {
                  loading.dismiss();
                } )
              )
              .subscribe( async ( res: any ) => {
                if ( res ) {
                  this.incrImg++;
                  this.incrLen=this.incrLen;
                  await this.deleteFileFromLocalStorage( imgEntry );
                  await this.uploadImageData();
                } else {
                  this.presentToast( 'File upload failed.' );
                }
              } );
          } );
        } )
        .catch( err => {
          this.presentToast( 'Error while reading file.' );
        } );


    } else {
      if ( this.incrLen===this.arrLen ) {
        // await this.getquestion();
      }
    }
  }

  /****:- delete uploaded image -:****/
  async deleteImage( index, imgEntry ) {

    const prompt=await this.alertCtrl.create( {
      header: 'Are you sure want to delete ?',
      // message: this.address,
      buttons: [
        {
          text: 'No',
          role: 'cancel',
          cssClass: 'secondary',
          handler: data => { }
        },
        {
          text: 'Yes',
          handler: async data => {
            await this.deleteFileFromLocalStorage( imgEntry );
            this.fullData.splice( index, 1 );
            this.checkEmptyValue();
          }
        }
      ],
      backdropDismiss: false
    } );
    await prompt.present();
  }


  deleteFileFromLocalStorage( imgEntry: any ) {
    this.storage.get( STORAGE_KEY ).then( images => {
      const arr=JSON.parse( images );
      const filtered=arr.filter( name => name!=imgEntry.name );
      this.storage.set( STORAGE_KEY, JSON.stringify( filtered ) );

      const correctPath=imgEntry.filePath.substr( 0, imgEntry.filePath.lastIndexOf( '/' )+1 );

      this.file.removeFile( correctPath, imgEntry.name ).then( res => {
        this.ref.detectChanges(); // trigger change detection cycle
        this.presentToast( 'File removed.' );
      }, err => alert( 'local file delete error :'+JSON.stringify( err ) ) );
    }, err => alert( 'storage file error: '+JSON.stringify( err ) ) );
  }

  async picZoom( src: string, note: string ) {
    // this.helperService.alert(this.domSanitizer.bypassSecurityTrustUrl(src));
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

  /***:- update array -:***/
  async updateOpt( e, index, type ) {

    this.fullData=await this.fullData.map( ( val, i ) => {
      if ( i==index ) {
        val[type]=e.detail.value;
      }
      return val;
    } );
    this.checkEmptyValue();
    console.log( this.fullData );
  }


  checkEmptyValue() {
    let count=0;
    this.fullData.map( ( e, i ) => {
      if ( !e.width||!e.height||!e.length ) {
        count++;
      }
    } );

    if ( count>0 ) {
      this.validateSubmitBtn=true;
    } else {
      this.validateSubmitBtn=false;
    }
  }
}
