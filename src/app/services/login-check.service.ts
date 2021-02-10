import { Injectable } from '@angular/core';
import {
  CanActivate,
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  Route
} from '@angular/router';

import { Observable } from 'rxjs';

@Injectable( {
  providedIn: 'root'
} )
export class LoginCheckService implements CanActivate {
  constructor( private router: Router ) { }

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean>|Promise<boolean>|boolean {
    // if (
    //   localStorage.getItem( 'user_id' )!==null&&
    //   localStorage.getItem( 'keepLogin' )!=='false'
    // ) 

    if (
      localStorage.getItem( 'user_id' )!==null ) {
      this.router.navigate( ['/jobs'] );
      return false;
    } else {
      return true;
      // navigate to not found page
    }
  }
}
