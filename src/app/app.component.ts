import { Component, OnInit } from '@angular/core';

import { Platform } from '@ionic/angular';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';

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
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar
  ) {
    this.initializeApp();
  }

  initializeApp() {
    this.platform.ready().then( () => {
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
