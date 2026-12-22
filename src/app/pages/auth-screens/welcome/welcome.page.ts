import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { IonicSlides } from '@ionic/angular/lazy';
import { Strings } from 'src/app/enum/strings.enum';
import { GlobalService } from 'src/app/services/global/global.service';
import { StorageService } from 'src/app/services/storage/storage.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class WelcomePage implements OnInit {

  swiperModules = [IonicSlides];

  constructor(
    private storage: StorageService,
    private global: GlobalService
  ) { }

  ngOnInit() {}

  async goToLogin() {
    await this.storage.setStorage(Strings.INTRO_KEY, 'true');
    this.global.navigateByUrl(Strings.LOGIN);
  }

}