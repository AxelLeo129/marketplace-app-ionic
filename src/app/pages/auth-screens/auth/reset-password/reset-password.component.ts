import { NgForm } from '@angular/forms';
import { Component, EventEmitter, Input, OnInit, Output, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ResetPasswordComponent implements OnInit {
  @Input() model: any;
  length!: number;
  @Output() check_email: EventEmitter<any> = new EventEmitter();
  @Output() verify_otp: EventEmitter<any> = new EventEmitter();
  @Output() set_password: EventEmitter<any> = new EventEmitter();

  constructor() {}

  ngOnInit() {}

  getOtpLength(length: number) {
    this.length = length;
  }

  onOtpChange(otp: any) {
    this.model.otp = otp;
    console.log(this.model.otp);
  }

  onSubmit(form: NgForm) {
    console.log(form);
    if (!form.valid) return;
    if (this.model.flag == 1) this.check_email.emit(form.value.email);
    else if (this.model.flag == 2) this.verify_otp.emit(this.model.otp);
    else this.set_password.emit(form.value.new_password);
  }
}
