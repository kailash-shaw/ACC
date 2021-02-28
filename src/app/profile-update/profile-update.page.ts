import {
  Component,
  OnInit,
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
  HttpClient
} from '@angular/common/http';
import { ImageViewerComponent } from '../shared/components/image-viewer/image-viewer.component';
import { Router, ActivatedRoute } from '@angular/router';
import {
  Camera,
  CameraOptions,
  PictureSourceType
} from '@ionic-native/camera/ngx';

import { Crop } from '@ionic-native/crop/ngx';


import { File, FileEntry } from '@ionic-native/file/ngx';
import { WebView } from '@ionic-native/ionic-webview/ngx';
import { Storage } from '@ionic/storage';
import { FilePath } from '@ionic-native/file-path/ngx';

import { finalize } from 'rxjs/operators';

const STORAGE_KEY='acc_images';

import { ApiService } from '../services/api.service';

import { NetworkService, ConnectionStatus } from '../services/offline/network.service';

import { EventsService } from '../services/events.service';

@Component( {
  selector: 'app-profile-update',
  templateUrl: './profile-update.page.html',
  styleUrls: ['./profile-update.page.scss'],
} )
export class ProfileUpdatePage implements OnInit {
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

  url: any='https://pinpoint21.com/vendorapp/profile_update.php';
  // url: any='http://localhost:9041/v1/api/user/file-testing';

  task_detail_url: any='task_details.php?task_id=';


  task_id: any;
  job_type: any;

  images=[];



  typeId: any;
  pageTitle: any;
  jobDetail: any;

  quest: any;
  fullData: any;

  postData=[];
  postImage=[];
  catIndex: any;


  arrLen: any;
  incrLen: any;
  incrImg: any=0;
  arrImg: any;

  userInfo: any;

  sync: any;

  constructor(

    private activatedRoute: ActivatedRoute,
    private router: ActivatedRoute,
    private route: Router,
    private network: NetworkService,
    // private data: MasterDataService,

    public alertCtrl: AlertController,
    private loadingCtrl: LoadingController,
    public modalController: ModalController,
    // private helperService: HelperService,
    private api: ApiService,
    private renderer: Renderer2,

    private camera: Camera,
    private crop: Crop,

    private file: File,
    private http: HttpClient,
    private webview: WebView,
    private actionSheetController: ActionSheetController,
    private toastController: ToastController,
    private storage: Storage,
    private plt: Platform,
    private loadingController: LoadingController,
    private ref: ChangeDetectorRef,
    private filePath: FilePath,

    private events: EventsService
  ) { }

  async ngOnInit() {
    await this.load();
  }

  async load() {
    this.task_id=this.activatedRoute.snapshot.paramMap.get( 'task_id' );

    this.userInfo=JSON.parse( localStorage.getItem( "userInfo" ) );
    this.job_type=localStorage.getItem( "job_type" );

    this.fullData=[];

    /*this.fullData=[{
      user_id: this.userInfo.user_id,
      user_name: this.userInfo.name,
      email: this.userInfo.email,
      mobile: this.userInfo.mobile,
      address: this.userInfo.address,
      image_path: ( this.userInfo.profile_pic )? this.userInfo.profile_pic:'../../assets/sample-profile.png'
    }];*/
    // image_path: '../../assets/profile.png'



    // await this.getJobDetail();
  }






  async getJobDetail() {
    await this.api.getApiData( `${this.task_detail_url}${this.task_id}`, true ).then( async ( res: any ) => {
      // console.log( 'resres', res );

      this.jobDetail=await res.detail;


    },
      err => alert( 'ngOnInit:=>'+JSON.stringify( err ) ) );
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

      this.crop.crop( imagePath, { quality: 100, targetWidth: -1, targetHeight: -1 } ).then( async ( newImage ) => {

        imagePath=await newImage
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
          imagePath=imagePath.split( '?' )[0]
          var copyPath=imagePath;
          var splitPath=copyPath.split( '/' );

          var imageName=splitPath[splitPath.length-1];
          var filePath=imagePath.split( imageName )[0];
          var filePathName=imagePath.split( imageName )[1];

          let correctPath=filePath;
          let currentName=imageName;

          const d=+new Date(),
            newFileName=d+'.jpg';
          this.copyFileToLocalDir( correctPath, currentName, newFileName );
        }

        this.checkEmptyValue();
      },
        error => console.error( 'Error cropping image', error )
      );

    } );
  }


  cropImage( fileUrl ) {
    this.crop.crop( fileUrl, { quality: 50 } )
      .then(
        newPath => {
          //this.showCroppedImage( newPath.split( '?' )[0] )
        },
        error => {
          alert( 'Error cropping image'+error );
        }
      );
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

      let user_info=this.fullData[0];
      const newEntry={
        name,
        image_path: resPath,
        user_name: user_info.user_name,
        user_id: user_info.user_id,
        email: user_info.email,
        mobile: user_info.mobile,
        address: user_info.address,
        filePath
      };


      // this.fullData=[newEntry, ...this.fullData];

      this.fullData=[];
      this.fullData.push( newEntry );
      this.checkEmptyValue();
      this.ref.detectChanges(); // trigger change detection cycle
    } );
  }

  async startUpload1() {
    this.incrLen=0;
    this.arrLen=this.postImage.length;
    // await this.uploadImageData();

    this.fullData.map( async ( imgEntry ) => {

      const imgData=new FormData();

      // imgData.append( 'file', imgBlob,imgEntry.name );
      imgData.append( 'file', 'file.name' );
      imgData.append( 'name', imgEntry.user_name );
      imgData.append( 'phone', imgEntry.phone );

      imgData.append( 'address', imgEntry.address );
      imgData.append( 'user_id', imgEntry.user_id );


      const loading=await this.loadingController.create();
      await loading.present();


      alert( 'url' )
      alert( this.url )
      await this.http.post( this.url, imgData ).pipe( finalize( () => {

        this.loginErr={
          errStatus: true,
          msg: 'You have update your profile successfully.'
        };
        loading.dismiss();
      } )
      ).subscribe( async ( res: any ) => {

        alert( `res=>${res}` )
        alert( `res.status=>${res.status}` )
        if ( res ) {
          alert( res );
        } else {
          this.presentToast( 'File upload failed.' );
        }
      } );
    } );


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

      const imgEntry=this.fullData[this.incrImg];
      if ( imgEntry.filePath ) {
        await this.file.resolveLocalFilesystemUrl( imgEntry.filePath ).then( async entry => {
          await ( entry as FileEntry ).file( async file => {
            const reader=new FileReader();
            const imgData=new FormData();
            reader.onloadend=async () => {
              const imgBlob=new Blob( [reader.result], {
                type: file.type
              } );

              imgData.append( 'file', imgBlob, file.name );
              imgData.append( 'name', imgEntry.user_name );
              imgData.append( 'mobile', imgEntry.mobile );
              // imgData.append( 'email', imgEntry.email );
              imgData.append( 'address', imgEntry.address );
              imgData.append( 'user_id', imgEntry.user_id );

            };

            // alert( `file=>${file}` );
            reader.readAsArrayBuffer( file );
            const loading=await this.loadingController.create();
            await loading.present();
            await this.http.post( this.url, imgData ).pipe( finalize( () => {
              loading.dismiss();
            } )
            ).subscribe( async ( res: any ) => {
              if ( res.status ) {
                this.incrLen++;
                // this.incrLen=this.incrLen;

                // if ( entry.length>0 ) {
                //   await this.deleteFileFromLocalStorage( imgEntry );
                // }
                await this.uploadImageData();
                let data=res.detail[0];
                this.setData( data )
                alert( 'You have update your profile successfully.' );
              } else {
                this.presentToast( 'File upload failed.' );
              }
            } );
          } );
        } ).catch( err => {
          this.presentToast( 'Error while reading file.' );
        } );

      } else {
        const imgData=new FormData();
        imgData.append( 'name', imgEntry.user_name );
        imgData.append( 'mobile', imgEntry.mobile );
        // imgData.append( 'email', imgEntry.email );
        imgData.append( 'address', imgEntry.address );
        imgData.append( 'user_id', imgEntry.user_id );

        const loading=await this.loadingController.create();
        await loading.present();
        await this.http.post( this.url, imgData ).pipe( finalize( () => {
          loading.dismiss();
        } )
        ).subscribe( async ( res: any ) => {
          if ( res.status ) {
            this.incrLen++;
            // this.incrLen=this.incrLen;

            // if ( entry.length>0 ) {
            //   await this.deleteFileFromLocalStorage( imgEntry );
            // }
            await this.uploadImageData();
            let data=res.detail[0];
            this.setData( data )
            alert( 'You have update your profile successfully.' );

          } else {
            this.presentToast( 'Profile data update error.' );
          }
        } );
      }

    } else {
      if ( this.incrLen===this.arrLen ) {

        this.loginErr={
          errStatus: true,
          msg: 'You have update your profile successfully.'
        };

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
        // this.presentToast( 'File removed.' );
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
      if ( !e.user_name||!e.email||!e.mobile||!e.address ) {
        count++;
      }
    } );

    if ( count>0 ) {
      this.validateSubmitBtn=true;
    } else {
      this.validateSubmitBtn=false;
    }
  }

  setData( data ) {
    localStorage.setItem( "userInfo", JSON.stringify( data ) );
    this.events.publishSomeData( data )
  }
}
