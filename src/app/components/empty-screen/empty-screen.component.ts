import { Component, OnInit, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-empty-screen',
  templateUrl: './empty-screen.component.html',
  styleUrls: ['./empty-screen.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,

})
export class EmptyScreenComponent implements OnInit {

  @Input() model?: {title?: string, subTitle?: string, icon?: string, color?: string, noSpace?: boolean};

  constructor() { }

  ngOnInit() {}

}
