import { Component, OnInit } from '@angular/core';
import { MenuController } from '@ionic/angular';
@Component( {
  selector: 'app-jobs',
  templateUrl: './jobs.page.html',
  styleUrls: ['./jobs.page.scss'],
} )
export class JobsPage implements OnInit {

  constructor( private menuCtrl: MenuController ) { }

  ngOnInit() {
    /***:- Menu activator -:***/
    var auth=localStorage.getItem( "authMenu" );
    if ( auth=='authenticated' ) {
      this.menuCtrl.enable( true, 'authenticated' );
    } else {
      this.menuCtrl.enable( true, 'unauthenticated' );
    }
  }

  ionViewWillEnter() {
    // this.menuCtrl.enable( false, 'authenticated' );
  }

}
