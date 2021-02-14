import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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




  async ngOnInit() {

    await this.load();
  }

  async load() {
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


    var auth=localStorage.getItem( "authMenu" );
    if ( auth=='authenticated' ) {
      this.menuCtrl.enable( true, 'authenticated' );
    } else {
      this.menuCtrl.enable( true, 'unauthenticated' );
    }

  }
  async onSubmit( values ) {

    await this.api.postApiData( this.apiUrl, values, true ).then(
      async ( res: any ) => {
        if ( res.status ) {
          const user=await res.detail[0];
          this.router.navigate( [`/phone-verify/${user.mobile}`] );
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
