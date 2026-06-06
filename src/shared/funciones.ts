import { ToastController, LoadingController  } from '@ionic/angular';

export class Toast{

    toastController: ToastController;

    constructor(
    ){
        this.toastController = new ToastController();
    }
    
    async mensajeToast(mensaje: string, color: string) {
        const toast = await this.toastController.create({
          message: mensaje,
          duration: 3500,
          color: color
        });
        toast.present(); 
      }
      
}

export class ControlDeCarga {
  loadingController: LoadingController;

  constructor(){
    this.loadingController = new LoadingController(); 
  }
  async mostrarLoader(texto: string) {  
    let resp = false;
    await new Promise( (resoverOK, fallo) => {
      this.loadingController.create({
        message: texto,
        backdropDismiss: true
      }).then((res) => {
        res.present(); 
        resoverOK(true); 
      }).catch(() => {
        fallo(true); 
      }); 
    } ).then( d => resp = true ).catch( d => resp = false);
    return resp;
  }
  ocultarLoader() { 
    this.loadingController.dismiss().then((res) => {
      //console.log('Loader ocultado correctamente', res);
    }).catch((error) => {
      //console.log('Error al ocultar loader', error);
    });
    
  }

}