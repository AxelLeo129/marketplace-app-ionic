import { Component, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { IonTabs } from '@ionic/angular/lazy';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class TabsPage implements OnInit {

  @ViewChild('tabs', {static: false}) tabs!: IonTabs;
  selectedTab: any;

  constructor() { }

  ngOnInit() {
    
  }

  setCurrentTab() {
    this.selectedTab = this.tabs.getSelected();
  }
  
}
