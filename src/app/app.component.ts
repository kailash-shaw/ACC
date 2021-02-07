import { Component, OnInit } from '@angular/core';

import { Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { MenuController } from '@ionic/angular';


@Component( {
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
} )
export class AppComponent implements OnInit {
  public selectedIndex=0;
  public appPages=[
    {
      title: 'My Profile',
      url: '/folder/my-profile',
      icon: 'mail'
    },
    {
      title: 'Work History',
      url: '/folder/work-history',
      icon: 'paper-plane'
    },
    {
      title: 'Help',
      url: '/folder/help',
      icon: 'heart'
    },
    {
      title: 'Logout',
      url: '/folder/logout',
      icon: 'archive'
    }
  ];
  public labels=['Help', 'About ACC'];

  constructor(
    private menuCtrl: MenuController,
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar
  ) {
    this.initializeApp();
  }


  initializeApp() {

    this.platform.ready().then( () => {

      /***:- Menu activator -:***/
      var auth=localStorage.getItem( "authMenu" );
      if ( auth=='authenticated' ) {
        this.menuCtrl.enable( true, 'authenticated' );
      } else {
        this.menuCtrl.enable( true, 'unauthenticated' );
      }

      this.statusBar.styleDefault();
      this.splashScreen.hide();
    } );
  }

  ngOnInit() {
    const path=window.location.pathname.split( 'folder/' )[1];
    if ( path!==undefined ) {
      this.selectedIndex=this.appPages.findIndex( page => page.title.toLowerCase()===path.toLowerCase() );
    }
  }


}
