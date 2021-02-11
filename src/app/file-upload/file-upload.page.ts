import { Component, OnInit } from '@angular/core';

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


  constructor() { }

  ngOnInit() {
  }
  addPhotoClick() {
    //
  }
}
