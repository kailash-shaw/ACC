import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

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

  url: any='task_list.php';

  job_type: any;



  constructor(

    private activatedRoute: ActivatedRoute
  ) { }

  async ngOnInit() {
    await this.load();
  }

  async load() {
    this.job_type=this.activatedRoute.snapshot.paramMap.get( 'job_type' );
  }
  addPhotoClick() {
    //
  }
}
