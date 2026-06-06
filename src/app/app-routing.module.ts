import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { NoPageFoundComponent } from './no-page-found/no-page-found.component';
import { AuthGuard } from '../guards/auth.guard'; 

const routes: Routes = [
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'home',
    canActivate: [ AuthGuard ],
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'sign-in',
    loadChildren: () => import('./sign-in/sign-in.module').then( m => m.SignInPageModule)
  },
  {
    path: 'new-free-room',
    canActivate: [ AuthGuard ],
    loadChildren: () => import('./new-free-room/new-free-room.module').then( m => m.NewFreeRoomPageModule)
  },
  {
    path: 'my-profile',
    canActivate: [ AuthGuard ],
    loadChildren: () => import('./my-profile/my-profile.module').then( m => m.MyProfilePageModule)
  },
  {
    path: 'get-coins',
    canActivate: [ AuthGuard ],
    loadChildren: () => import('./get-coins/get-coins.module').then( m => m.GetCoinsPageModule)
  },
  {
    path: 'create-room',
    canActivate: [ AuthGuard ],
    loadChildren: () => import('./create-room/create-room.module').then( m => m.CreateRoomPageModule)
  },
  {
    path: 'wait-room',
    canActivate: [ AuthGuard ],
    loadChildren: () => import('./wait-room/wait-room.module').then( m => m.WaitRoomPageModule)
  }, 
  {
    path: 'my-boards',
    canActivate: [ AuthGuard ],
    loadChildren: () => import('./my-boards/my-boards.module').then( m => m.MyBoardsPageModule)
  }, 
  {
    path: 'event-boards',
    loadChildren: () => import('./event-boards/event-boards.module').then( m => m.EventBoardsPageModule)
  },
  {
    path: 'cupon',
    canActivate: [ AuthGuard ],
    loadChildren: () => import('./cupon/cupon.module').then( m => m.CuponPageModule)
  },{
    path: 'personalize',
    canActivate: [ AuthGuard ],
    loadChildren: () => import('./personalize/personalize.module').then( m => m.PersonalizePageModule)
  },
  {
    path: 'restore',
    loadChildren: () => import('./restore/restore.module').then( m => m.RestorePageModule)
  },
  {
    path: 'splash',
    loadChildren: () => import('./splash/splash.module').then( m => m.SplashPageModule)
  },
  
  { 
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  { path: '**', component: NoPageFoundComponent },

  
  
  

  

   
  
 

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
