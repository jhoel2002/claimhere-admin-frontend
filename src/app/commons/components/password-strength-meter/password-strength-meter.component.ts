import { Component, OnInit, Input, Output, EventEmitter, SimpleChanges, OnChanges } from '@angular/core';

@Component({
  selector: 'password-strength-meter',
  templateUrl: './password-strength-meter.component.html',
  styleUrls: ['./password-strength-meter.component.scss']
})
export class PasswordStrengthMeterComponent implements OnInit, OnChanges {
  @Input() password!: string;
  @Input() minLength: number = 8;
  @Input() numberCheck?: boolean = true;
  @Input() specialCharCheck?: boolean = true;
  @Input() smallcaseCheck?: boolean = true;
  @Input() uppercaseCheck?: boolean = true;


  @Output() strengthChange = new EventEmitter<number>();
  public strengthText: string = '';
  public score: number = 0;
  public feedbackArr: Array<any> = [];
  constructor() { }

  ngOnInit() {}

  ngOnChanges(changes: SimpleChanges) {
    if (changes['password']) {
      this.checkStrength();
      this.strengthChange.emit(this.score);
    }
  }
  
  checkStrength() {
    let totalCriteria = 1; //One is always there becuse there will be atleast 8 char length check
    totalCriteria = this.numberCheck ? totalCriteria + 1 : totalCriteria;
    totalCriteria = this.specialCharCheck ? totalCriteria + 1 : totalCriteria;
    totalCriteria = this.smallcaseCheck ? totalCriteria + 1 : totalCriteria;
    totalCriteria = this.uppercaseCheck ? totalCriteria + 1 : totalCriteria;
    this.feedbackArr = [];
    this.score = 0;
    this.score = this.isLengthMet() ? this.score + parseFloat((100 / totalCriteria).toFixed(2)) : this.score;
    this.score = this.specialCharCheck && this.isSpecialCharMet() ? this.score + parseFloat((100 / totalCriteria).toFixed(2)) : this.score;
    this.score = this.numberCheck && this.isNumberMet() ? this.score + parseFloat((100 / totalCriteria).toFixed(2)) : this.score;
    this.score = this.smallcaseCheck && this.isSmallcaseMet() ? this.score + parseFloat((100 / totalCriteria).toFixed(2)) : this.score;
    this.score = this.uppercaseCheck && this.isUppercaseMet() ? this.score + parseFloat((100 / totalCriteria).toFixed(2)) : this.score;
    this.getStrengthText();
  }
  isLengthMet() {
    if(this.password.length >= this.minLength) {
      this.feedbackArr.push({'label': `Mínimo ${this.minLength} caracteres`, status: true});
      return true;
    } else {
      this.feedbackArr.push({'label': `Mínimo ${this.minLength} caracteres`, status: false});
      return false;
    }
  }
  isSpecialCharMet() {
    if( (/[!@#$%*]/).test(this.password) ){
      this.feedbackArr.push({'label': `Un carácter especial`, status: true});
      return true;
    } else {
      this.feedbackArr.push({'label': `Un carácter especial`, status: false});
      return false;
    }
  }
  isNumberMet() {
    if((/[0-9]/).test(this.password)) {
      this.feedbackArr.push({'label': `Un número`, status: true});
      return true;
    } else {
      this.feedbackArr.push({'label': `Un número`, status: false});
      return false;
    }
  }
  isSmallcaseMet() {
    if( (/[a-z]/).test(this.password) ) {
      this.feedbackArr.push({'label': `Una letra minúscula`, status: true});
      return true;
    } else {
      this.feedbackArr.push({'label': `Una letra minúscula`, status: false});
      return false;
    }
  }
  isUppercaseMet() {
    if( (/[A-Z]/).test(this.password) ) {
      this.feedbackArr.push({'label': `Una letra mayúscula`, status: true});
      return true;
    } else {
      this.feedbackArr.push({'label': `Una letra mayúscula`, status: false});
      return false;
    }
  }

  getStrengthText() {
    this.strengthText = ''
    switch (this.score) {
      case 1:
      case 20:
      case 25:      
        this.strengthText = 'Demasiado corta';
        break;
      case 2:
      case 33.33:
      case 40:      
        this.strengthText = 'Débil';
        break;
      case 3:
      case 60:
      case 50:
      case 66.66:
        this.strengthText = 'Regular';
        break;
      case 4:
      case 80:
      case 75:
        this.strengthText = 'Buena';
        break;
      case 5:
      case 100:
      case 99.99:
        this.strengthText = 'Fuerte';
        break;

    }
  }
}
