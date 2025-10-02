import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-loading-item',
  templateUrl: './loading-item.component.html',
  styleUrls: ['./loading-item.component.scss'],
  standalone: false,
})
export class LoadingItemComponent implements OnInit {

  dummy = Array(10);

  constructor() { }

  ngOnInit() {}

}
