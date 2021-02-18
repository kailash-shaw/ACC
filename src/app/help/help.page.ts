//home.page.ts
import { Component, OnInit } from '@angular/core';


import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';



@Component( {
  selector: 'app-help',
  templateUrl: './help.page.html',
  styleUrls: ['./help.page.scss'],
} )
export class HelpPage implements OnInit {
  url='page.php?page_id=2';
  aboutCmsData='';

  constructor( private api: ApiService, private helperService: HelperService ) { }

  ngOnInit() {
    this.aboutCmsContent();
  }
  aboutCmsContent() {
    this.api.postApiData( this.url, { cms_id: 3 }, true ).then(
      async ( res: any ) => {
        const result=await res.detail[0];
        const resultEdited=await this.helperService.removeHtmlTag( result.page_desc );
        this.aboutCmsData=resultEdited;
      },
      err => alert( 'aboutCmsContent:=>'+JSON.stringify( err ) ) );
  }

}
