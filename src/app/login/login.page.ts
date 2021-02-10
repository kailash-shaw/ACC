import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, NavigationExtras } from '@angular/router';
import { MenuController } from '@ionic/angular';

import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';


@Component( {
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
} )
export class LoginPage implements OnInit {
  res: any;
  keepLogin=true;
  loginErr={
    errStatus: false,
    msg: ''
  };
  constructor(
    private menuCtrl: MenuController,
    public api: ApiService,
    private helperService: HelperService,
    public formBuilder: FormBuilder,
    private router: Router,
    public route: ActivatedRoute
  ) { }

  apiUrl='mobilecheck.php';
  validationsForm: FormGroup;
  validationMessages=this.helperService.validationMessage();




  ngOnInit() {
    this.validationsForm=this.formBuilder.group( {
      mobile: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 10 ),
          Validators.maxLength( 10 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      )
    } );
  }
  async onSubmit( values ) {

    /*console.log( values )
     if ( values ) {
 
       let data=[
         {
           "mobile": "9830171657"
         }
       ];
       let navigationExtras: NavigationExtras={ state: data };
       this.router.navigate( ['/phone-verify'], navigationExtras );
       return 0;
     }*/


    await this.api.postApiData( this.apiUrl, values, true ).then(
      async ( res: any ) => {
        if ( res.status ) {
          const user=await res.detail;

          let navigationExtras: NavigationExtras={ state: user };
          this.router.navigate( ['/phone-verify'], navigationExtras );

          /* localStorage.setItem( 'authMenu', 'authenticated' );
           localStorage.setItem( 'insp_id', user[0].insp_id );
           localStorage.setItem( 'admin_id', user[0].admin_id );
           localStorage.setItem( 'keepLogin', values.keepLogin );
           this.router.navigate( ['/dashboard'] );*/
        } else {
          alert( res.message );
          this.loginErr.errStatus=true;
          this.loginErr.msg=res.message;

          setTimeout( () => {
            this.loginErr.errStatus=false;
          }, 10000 );
        }
      },
      err => alert( 'onSubmit:=>'+JSON.stringify( err ) ) );

  }

  ionViewWillEnter() {
    // this.menuCtrl.enable( false, 'authenticated' );
  }
  ngOnDestroy() {
    // this.menuCtrl.enable( true );
    this.menuCtrl.swipeGesture( true );
  }

}
