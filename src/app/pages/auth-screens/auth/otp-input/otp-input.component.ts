import { Component, EventEmitter, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-otp-input',
  templateUrl: './otp-input.component.html',
  styleUrls: ['./otp-input.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class OtpInputComponent implements OnInit {

  config = {
    length: 4,
    allowNumbersOnly: true,
    inputClass: 'otp-input-style'
  };
  @Output() otp: EventEmitter<any> = new EventEmitter();
  @Output() length: EventEmitter<any> = new EventEmitter();

  constructor() { }

  ngOnInit() {
    this.length.emit(this.config.length);
  }

  onOtpChange(otp: string) {
    this.otp.emit(otp);
  }

}
