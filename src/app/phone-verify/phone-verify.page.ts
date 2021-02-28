import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MenuController } from '@ionic/angular';

import { ApiService } from '../services/api.service';
import { HelperService } from '../services/helper.service';
import { EventsService } from '../services/events.service';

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
  mobile: any;

  constructor(
    private menuCtrl: MenuController,
    public api: ApiService,
    private helperService: HelperService,
    public formBuilder: FormBuilder,
    private router: Router,
    public route: ActivatedRoute,
    private events: EventsService
  ) {
    /*this.route.queryParams.subscribe( params => {
      if ( this.router.getCurrentNavigation().extras.state ) {
        this.userData=this.router.getCurrentNavigation().extras.state;
      }
    } );*/
  }

  apiUrl='login.php';
  validationsForm: FormGroup;
  validationMessages=this.helperService.validationMessage();




  async ngOnInit() {
    await this.load();
  }


  async load() {


    this.mobile=this.route.snapshot.paramMap.get( 'mobile' );
    this.validationsForm=this.formBuilder.group( {
      otp1: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 1 ),
          Validators.maxLength( 1 ),
          Validators.required,
          Validators.pattern( '^(0|[1-9][0-9]*)$' )
        ] )
      ),
      otp2: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 1 ),
          Validators.maxLength( 1 ),
          Validators.required,
          Validators.pattern( '^(0|[1-9][0-9]*)$' )
        ] )
      ),
      otp3: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 1 ),
          Validators.maxLength( 1 ),
          Validators.required,
          Validators.pattern( '^(0|[1-9][0-9]*)$' )
        ] )
      ),
      otp4: new FormControl(
        '',
        Validators.compose( [
          Validators.minLength( 1 ),
          Validators.maxLength( 1 ),
          Validators.required,
          Validators.pattern( '^(0|[1-9][0-9]*)$' )
        ] )
      )
    } );



    if ( !this.mobile ) {
      this.router.navigate( ['/login'] );
    }
  }
  async onSubmit( values ) {

    console.log( values )

    let postData: any={

    }
    if ( this.mobile ) {
      postData.mobile=this.mobile;
    } else {
      this.router.navigate( ['/login'] )
    }

    if ( values ) {
      let otp=`${values.otp1}${values.otp2}${values.otp3}${values.otp4}`;
      postData.password=otp;
    }


    await this.api.postApiData( this.apiUrl, postData, true ).then(
      async ( res: any ) => {
        if ( res.status ) {
          const user=await res.detail[0];

          localStorage.setItem( 'authMenu', 'authenticated' );
          localStorage.setItem( 'userInfo', JSON.stringify( user ) );
          localStorage.setItem( 'user_id', user.user_id );

          this.setData( user );
          this.router.navigate( ['/jobs'] );
        } else {
          alert( res.message );
          this.loginErr.errStatus=true;
          this.loginErr.msg='Please check your password.';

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

    if ( event.target.value.length>1 ) {
      alert( 'The Password should be one digit.' );
      event.target.value='';
      return 0;
    }

    if ( event.target.value.length<1&&prev ) {
      prev.setFocus();
    }
    else if ( next&&event.target.value.length==1 ) {
      next.setFocus();
    }
    else {
      return 0;
    }
  }

  setData( data ) {
    localStorage.setItem( "userInfo", JSON.stringify( data ) );
    this.events.publishSomeData( data )
  }
}
