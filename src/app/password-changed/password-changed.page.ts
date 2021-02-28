import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuController } from '@ionic/angular';

import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';

import { MustMatch } from './confirmed.validator';

@Component( {
  selector: 'app-password-changed',
  templateUrl: './password-changed.page.html',
  styleUrls: ['./password-changed.page.scss'],
} )
export class PasswordChangedPage implements OnInit {
  userInfo: any;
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

  apiUrl='password_change.php';
  validationsForm: FormGroup;
  validationMessages=this.helperService.validationMessage();




  async ngOnInit() {

    await this.load();
  }

  async load() {
    this.validationsForm=this.formBuilder.group( {
      password: new FormControl(
        '',
        Validators.compose( [
          Validators.required,
          Validators.minLength( 4 ),
          Validators.maxLength( 4 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      ),
      cpassword: new FormControl(
        '',
        Validators.compose( [
          Validators.required,
          Validators.minLength( 4 ),
          Validators.maxLength( 4 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      )
    }, {
      validator: MustMatch( 'password', 'cpassword' )
    } );

  }



  async onSubmit( values ) {
    this.userInfo=JSON.parse( localStorage.getItem( "userInfo" ) );


    if ( values.password!=values.cpassword ) {
      this.loginErr.errStatus=true;
      this.loginErr.msg='The confirm password not match.';
      return 0;
    }
    let data={
      password: values.cpassword,
      user_id: this.userInfo.user_id

    }

    await this.api.postApiData( this.apiUrl, data, true ).then(
      async ( res: any ) => {
        if ( res.status ) {

          alert( 'Your password changed successfully. ' )
          localStorage.clear();


          var auth=localStorage.getItem( "authMenu" );
          if ( auth=='authenticated' ) {
            this.menuCtrl.enable( true, 'authenticated' );
          } else {
            this.menuCtrl.enable( true, 'unauthenticated' );
          }


          this.router.navigate( ['/login'] );

          // const user=await res.detail[0];
          // this.router.navigate( [`/phone-verify/${user.mobile}`] );
        } else {
          console.log( res.message );
          this.loginErr.errStatus=true;
          this.loginErr.msg=res.message;

          setTimeout( () => {
            this.loginErr.errStatus=false;
          }, 10000 );
        }
      },
      err => console.log( 'onSubmit:=>'+JSON.stringify( err ) ) );

  }

  ionViewWillEnter() {
    // this.menuCtrl.enable( false, 'authenticated' );
  }
  ngOnDestroy() {
    // this.menuCtrl.enable( true );
    this.menuCtrl.swipeGesture( true );
  }

}
