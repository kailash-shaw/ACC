import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuController } from '@ionic/angular';

import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';


@Component( {
  selector: 'app-phone-verify',
  templateUrl: './phone-verify.page.html',
  styleUrls: ['./phone-verify.page.scss'],
} )
export class PhoneVerifyPage implements OnInit {

  OTP: string='';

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

  apiUrl='login';
  validationsForm: FormGroup;
  validationMessages=this.helperService.validationMessage();




  ngOnInit() {
    this.validationsForm=this.formBuilder.group( {
      otp1: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 1 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      ),
      otp2: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 1 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      ),
      otp3: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 1 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      ),
      otp4: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 1 ),
          Validators.required
          // Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])[a-zA-Z0-9]+$')
        ] )
      )
    } );
  }
  async onSubmit( values ) {

    console.log( values )
    if ( values ) {
      localStorage.setItem( 'authMenu', 'authenticated' );
      this.router.navigate( ['/jobs'] );
      return 0;
    }


    await this.api.postApiData( this.apiUrl, values, true ).then(
      async ( res: any ) => {
        if ( res.success ) {
          const user=await res.data;
          localStorage.setItem( 'authMenu', 'authenticated' );
          localStorage.setItem( 'insp_id', user[0].insp_id );
          localStorage.setItem( 'admin_id', user[0].admin_id );
          localStorage.setItem( 'keepLogin', values.keepLogin );
          this.router.navigate( ['/dashboard'] );
        } else {
          alert( res.message );
          this.loginErr.errStatus=true;
          this.loginErr.msg='Please check user name or password .';

          setTimeout( () => {
            this.loginErr.errStatus=false;
          }, 5000 );
        }
      },
      err => alert( 'onSubmit:=>'+JSON.stringify( err ) ) );

  }

  ionViewWillEnter() {
    // this.menuCtrl.enable( false, 'authenticated' );
  }
  ngOnDestroy() {
    // this.menuCtrl.enable( true );
    /***:- Menu activator -:***/
    var auth=localStorage.getItem( "authMenu" );
    if ( auth=='authenticated' ) {
      this.menuCtrl.enable( true, 'authenticated' );
    } else {
      this.menuCtrl.enable( true, 'unauthenticated' );
    }

    this.menuCtrl.swipeGesture( true );
  }
  otpController( event, next, prev ) {


    // if ( index==4 ) {
    //   console.log( "submit" )
    // }
    if ( event.target.value.length<1&&prev ) {
      prev.setFocus()
    }
    else if ( next&&event.target.value.length>0 ) {
      next.setFocus();
    }
    else {
      return 0;
    }
  }
}
