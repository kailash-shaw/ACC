import { Component, OnInit, ViewChild } from '@angular/core';
import { IonRouterOutlet, Platform, LoadingController, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { MenuController } from '@ionic/angular';

import { NetworkService, ConnectionStatus } from './services/offline/network.service';


@Component( {
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
} )
export class AppComponent implements OnInit {
  lastTimeBackPress=0;
  timePeriodToExit=2000;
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

  public unAuthorizePages=[
    {
      title: 'Help',
      url: '/help',
      icon: 'mail'
    },
    {
      title: 'About ACC',
      url: '/about-us',
      icon: 'paper-plane'
    }
  ];

  userInfo: any;
  userName: any;
  // public labels=['Help', 'About ACC'];
  @ViewChild( IonRouterOutlet ) routerOutlet: IonRouterOutlet;

  constructor(
    private menuCtrl: MenuController,
    private platform: Platform,
    private splashScreen: SplashScreen,
    private statusBar: StatusBar,

    private router: Router,
    private loadingCtrl: LoadingController,
    private network: NetworkService,

    private toast: ToastController,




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


      this.statusBar.styleLightContent();
      setTimeout( () => {
        this.splashScreen.hide();
      }, 2000 );
    } );

    this.platform.backButton.subscribe( async () => {

      if ( this.router.url==='/jobs' ) {
        if ( new Date().getTime()-this.lastTimeBackPress<this.timePeriodToExit ) {
          // tslint:disable-next-line: no-string-literal
          navigator['app'].exitApp(); // work in ionic 4

        } else {
          const toast=this.toast.create( {
            message: `Press back again to exit App.`,
            duration: 2000,
            position: 'bottom'
          } );
          this.lastTimeBackPress=new Date().getTime();
          toast.then( toast => toast.present() );
        }
      } else if ( this.routerOutlet&&this.routerOutlet.canGoBack() ) {
        this.routerOutlet.pop();
      }

    } );
  }

  ngOnInit() {

    let userData=localStorage.getItem( "userInfo" );
    if ( userData ) {

      this.userInfo=JSON.parse( userData );

      this.userName=this.userInfo.name;
    }
    /*const path=window.location.pathname.split( 'folder/' )[1];
    if ( path!==undefined ) {
      this.selectedIndex=this.appPages.findIndex( page => page.title.toLowerCase()===path.toLowerCase() );
    }*/
  }

  async rootRedirection( url ) {
    if ( this.network.getCurrentNetworkStatus()==ConnectionStatus.Offline ) {
      if ( url==='inspection-list'||url==='dashboard' ) {
        // return true;
      } else {
        alert( 'You are offline' );
        return false;
      }
    }
    const loading=await this.loadingCtrl.create();
    await loading.present();
    if ( this.router.navigate( ['/'+url] ) ) {
      await loading.dismiss();
    }
  }

}
