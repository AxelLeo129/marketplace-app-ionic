import { Injectable } from '@angular/core';
import { ActionSheetController, AlertController, LoadingController, ModalController, ToastController, isPlatform } from '@ionic/angular/lazy';
import { StatusBar, Style } from '@capacitor/status-bar';
import { Capacitor } from '@capacitor/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Router } from '@angular/router';
import { StorageService } from '../storage/storage.service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  isLoading: boolean = false;
  private events = new Subject<{ name: string, data: any }>();

  constructor(
    private router: Router,
    private alertCtrl: AlertController,
    private toastCtrl: ToastController,
    private loadingCtrl: LoadingController,
    private modalCtrl: ModalController,
    private actionSheetCtrl: ActionSheetController,
    private storageService: StorageService
  ) { }

  setLoader() {
    this.isLoading = !this.isLoading;
  }

  showAlert(message: string, header?: string, buttonArray?: any, inputs?: any) {
    this.alertCtrl.create({
      header: header ? header : 'Autenticación fallida',
      message: message,
      inputs: inputs ? inputs : [],
      buttons: buttonArray ? buttonArray : ['Okay']
    })
    .then(alertEl => alertEl.present());
  }

  checkErrorMessageForAlert(error: any, msg?: any) {
    if(error?.error?.message) {
      msg = error.error.message;
    }
    this.showAlert(msg);
  }

  async showActionSheet(buttonArray: any, header?: string) {
    const actionSheet = await this.actionSheetCtrl.create({
      header: header ? header : 'Options',
      buttons: buttonArray
    });
    await actionSheet.present();
    // const { role } = await actionSheet.onDidDismiss();
    // console.log('onDidDismiss resolved with role', role);
  }

  async showToast(msg: string, color: string, position: any, duration = 3000) {
    const toast = await this.toastCtrl.create({
      message: msg,
      duration: duration,
      color: color,
      position: position
    });
    toast.present();
  }

  errorToast(msg?: string, duration = 4000) {
    this.showToast(msg ? msg : 'No Internet Connection', 'danger', 'bottom', duration);
  }

  checkMessageForErrorToast(error: any, msg?: string) {
    if(error?.error?.message) {
      msg = error.error.message;
    }
    this.errorToast(msg);
  }

  successToast(msg: string) {
    this.showToast(msg, 'success', 'bottom');
  }

  showLoader(msg?: string, spinner?: any) {
    // this.isLoading = true;
    if(!this.isLoading) this.setLoader();
    return this.loadingCtrl.create({
      message: msg,
      spinner: spinner ? spinner : 'bubbles'
    }).then(res => {
      res.present().then(() => {
        if(!this.isLoading) {
          res.dismiss().then(() => {
            console.log('abort presenting');
          });
        }
      })
    })
    .catch(e => {
      console.log('show loading error: ', e);
    });
  }

  hideLoader() {
    // this.isLoading = false;
    if(this.isLoading) this.setLoader();
    return this.loadingCtrl.dismiss()
    .then(() => console.log('dismissed'))
    .catch(e => console.log('error hide loader: ', e));
  }

  async createModal(options: any) {
    const modal = await this.modalCtrl.create(options);
    await modal.present();
    const { data } = await modal.onWillDismiss();    
    if(data) return data;
  }

  modalDismiss(val?: any) {
    let data: any = val ? val : null;    
    this.modalCtrl.dismiss(data);
  }

  getIcon(title: string) {
    const name = title.toLowerCase();
    switch(name) {
      case 'home': return 'home-outline';
      case 'work': return 'briefcase-outline';
      default: return 'location-outline';
    }
  }

  async customStatusbar(primaryColor?: boolean) {
    if(Capacitor.getPlatform() != 'web') {
      await StatusBar.setStyle({ style: primaryColor ? Style.Light : Style.Dark });
      if(isPlatform('android')) StatusBar.setBackgroundColor({color : primaryColor ? '#ffffff' : '#005489'});
    }
  }

  async takePicture() {
    // take picture
    const image = await Camera.getPhoto({
      quality: 90, // can increase quality to 100 - result in bigger file size
      // allowEditing: false,
      source: CameraSource.Prompt,
      width: 600,
      resultType: CameraResultType.Base64,
      // saveToGallery: false
    });
    console.log(image);
    return image;
    // let pic = 'data:image/png;base64,' + image.base64String;
    // return pic;
  }

  getBlob(b64Data: any) {
    let contentType = '';
    let sliceSize = 512;

    b64Data = b64Data.replace(/data\:image\/(jpeg|jpg|png)\;base64\,/gi, '');

    let byteCharacters = atob(b64Data);
    let byteArrays: any[] = [];

    for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
      let slice = byteCharacters.slice(offset, offset + sliceSize);

      let byteNumbers = new Array(slice.length);
      for (let i = 0; i < slice.length; i++) {
        byteNumbers[i] = slice.charCodeAt(i);
      }

      let byteArray = new Uint8Array(byteNumbers);
      byteArrays.push(byteArray);
    }

    let blob = new Blob(byteArrays, { type: contentType });
    return blob;
  }

  checkPlatform(platform = 'web') {
    if(Capacitor.getPlatform() == platform) return true;
    return false;
  }

  /**
   * Abre el marcador del teléfono con el número indicado.
   * Un enlace `tel:` funciona en Android, iOS y web sin plugins.
   */
  async call(number: string) {
    window.open(`tel:${number}`, '_system');
  }

  navigateByUrl(url: string, replaceUrl = true) {    
    if(replaceUrl == false) this.router.navigateByUrl(url);
    else this.router.navigateByUrl(url, {replaceUrl: replaceUrl});
  }

  navigate(url: any) {
    this.router.navigate(url);
  }

  isIos() {
    if(Capacitor.getPlatform() == 'ios') return true;
    return false;
  }
  
  isLoggedIn = async () => {
    const token = await this.storageService.getStorage('token');
    const user = await this.storageService.getStorage('user');
    if(!token || !user) { 
      return false
    }
    return true
  }  

  emitEvent(name: string, data: any) {
    this.events.next({ name, data });
  }

  onEvent(name: string, callback: (data: any) => void) {
    this.events.subscribe(event => {
      if (event.name === name) {
        callback(event.data);
      }
    });
  }
}
