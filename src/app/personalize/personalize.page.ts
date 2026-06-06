import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MenuController } from '@ionic/angular'; 
import { Location } from "@angular/common";
import { LoadingController } from '@ionic/angular';
import { ToastController } from '@ionic/angular'; 

@Component({
  selector: 'app-personalize',
  templateUrl: './personalize.page.html',
  styleUrls: ['./personalize.page.scss'],
})
export class PersonalizePage implements OnInit {

  constructor(
    private location: Location, 
    private fb: FormBuilder,   
    public menuCtrl: MenuController,
    public loadingController: LoadingController,
    public toastController: ToastController,
  ) {  
  }

  ngOnInit() {
  }

  regresar(){
    this.location.back();
  }

  showMenu(){
    this.menuCtrl.open();
  }
}
