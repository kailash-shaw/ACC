import { Component, OnInit, ViewChild } from '@angular/core';
import { IonRouterOutlet, Platform, LoadingController, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';
import { SplashScreen } from '@ionic-native/splash-screen/ngx';
import { StatusBar } from '@ionic-native/status-bar/ngx';
import { MenuController } from '@ionic/angular';

import { NetworkService, ConnectionStatus } from './services/offline/network.service';

import { EventsService } from './services/events.service';


@Component( {
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
} )
export class AppComponent implements OnInit {
  lastTimeBackPress = 0;
  timePeriodToExit = 2000;
  public selectedIndex;

  public appPages = [
    {
      title: 'My Profile',
      url: '/profile-update'
    },
    {
      title: 'Change Password',
      url: '/password-changed'
    },
    {
      title: 'My Tasks',
      url: '/jobs'
    },
    {
      title: 'Work History',
      url: '/category-job-history'
    },
    {
      title: 'Help',
      url: '/help'
    }
  ];

  public unAuthorizePages = [
    {
      title: 'Login',
      url: '/login'
    },
    {
      title: 'Help',
      url: '/help'
    },
    {
      title: 'About ACC',
      url: '/about-us'
    }
  ];

  userInfo: any;
  userName: any;
  userImage: any = '../assets/sample-profile.png';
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

    public events: EventsService,


  ) {
    this.initializeApp();
  }


  initializeApp() {

    this.platform.ready().then( () => {

      /***:- Menu activator -:***/
      const auth = localStorage.getItem( 'authMenu' );
      if ( auth === 'authenticated' ) {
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

      if ( this.router.url === '/jobs' ) {
        if ( new Date().getTime() - this.lastTimeBackPress < this.timePeriodToExit ) {
          // tslint:disable-next-line: no-string-literal
          navigator['app'].exitApp(); // work in ionic 4

        } else {
          const toast = this.toast.create( {
            message: `Press back again to exit App.`,
            duration: 2000,
            position: 'bottom'
          } );
          this.lastTimeBackPress = new Date().getTime();
          toast.then( toast => toast.present() );
        }
      } else if ( this.routerOutlet && this.routerOutlet.canGoBack() ) {
        this.routerOutlet.pop();
      }

    } );
  }

  ngOnInit() {




    this.userInfoData();


    this.events.getObservable().subscribe( ( data ) => {
      console.log( 'Data received:', data );
      this.userInfoData();
      /* this.reviewerService.getReviewer( data.userId ).snapshotChanges().subscribe( res => {
         this.userProfile=res.payload.toJSON();
       } );*/
    } );

  }

  async rootRedirection( url, i ) {
    /* if ( this.network.getCurrentNetworkStatus()==ConnectionStatus.Offline ) {
       if ( url==='jobs' ) {
         // return true;
       } else {
         alert( 'You are offline' );
         return false;
       }
     }*/

    this.selectedIndex = i;
    const loading = await this.loadingCtrl.create();
    await loading.present();
    if ( this.router.navigate( ['/' + url] ) ) {
      await loading.dismiss();
    }
  }

  userInfoData() {
    const userData = localStorage.getItem( 'userInfo' );
    if ( userData ) {

      this.userInfo = JSON.parse( userData );

      this.userName = this.userInfo.name;

      if ( this.userInfo.profile_pic ) {
        this.userImage = this.userInfo.profile_pic;
      } else {
        this.userImage = '../assets/sample-profile.png';
      }
    }
  }

}
