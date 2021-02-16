//home.page.ts
import { Component, OnInit } from '@angular/core';
import { Camera, CameraOptions } from '@ionic-native/Camera/ngx';
import { Crop } from '@ionic-native/crop/ngx';
import { File } from '@ionic-native/file/ngx';
import { ActionSheetController } from '@ionic/angular';


@Component( {
  selector: 'app-help',
  templateUrl: './help.page.html',
  styleUrls: ['./help.page.scss'],
} )
export class HelpPage implements OnInit {

  croppedImagepath="";
  isLoading=false;

  imagePickerOptions={
    maximumImagesCount: 1,
    quality: 50
  };

  constructor(
    private camera: Camera,
    private crop: Crop,
    public actionSheetController: ActionSheetController,
    private file: File
  ) { }
  ngOnInit(): void {
    //throw new Error( 'Method not implemented.' );
  }


  pickImage( sourceType ) {
    const options: CameraOptions={
      quality: 100,
      sourceType: sourceType,
      destinationType: this.camera.DestinationType.FILE_URI,
      encodingType: this.camera.EncodingType.JPEG,
      mediaType: this.camera.MediaType.PICTURE
    }
    this.camera.getPicture( options ).then( ( imageData ) => {
      // imageData is either a base64 encoded string or a file URI
      // If it's base64 (DATA_URL):
      // let base64Image = 'data:image/jpeg;base64,' + imageData;
      this.cropImage( imageData )
    }, ( err ) => {
      // Handle error
    } );
  }

  async selectImage() {
    const actionSheet=await this.actionSheetController.create( {
      header: "Select Image source",
      buttons: [{
        text: 'Load from Library',
        handler: () => {
          this.pickImage( this.camera.PictureSourceType.PHOTOLIBRARY );
        }
      },
      {
        text: 'Use Camera',
        handler: () => {
          this.pickImage( this.camera.PictureSourceType.CAMERA );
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

  cropImage( fileUrl ) {
    this.crop.crop( fileUrl, { quality: 50 } )
      .then(
        newPath => {
          this.showCroppedImage( newPath.split( '?' )[0] )
        },
        error => {
          alert( 'Error cropping image'+error );
        }
      );
  }

  showCroppedImage( ImagePath ) {
    this.isLoading=true;
    var copyPath=ImagePath;
    var splitPath=copyPath.split( '/' );
    var imageName=splitPath[splitPath.length-1];
    var filePath=ImagePath.split( imageName )[0];

    // this.croppedImagepath=base64;
    alert( `copyPath=>${copyPath}` )
    alert( `splitPath=>${splitPath}` )
    alert( `imageName=>${imageName}` )
    alert( `imageName=>${imageName}` )
    alert( `filePath=>${filePath}` )
    this.file.readAsDataURL( filePath, imageName ).then( base64 => {
      this.croppedImagepath=base64;

      alert( this.croppedImagepath )
      this.isLoading=false;
    }, error => {
      alert( 'Error in showing image'+error );
      this.isLoading=false;
    } );
  }
}