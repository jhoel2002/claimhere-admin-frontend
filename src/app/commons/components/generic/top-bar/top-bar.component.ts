import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { AuthResponse } from 'src/app/commons/models/auth-response.model';
import { LoginService } from 'src/app/commons/services/login.service';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.scss'],
})
export class TopBarComponent implements OnInit {
  userData?: AuthResponse;
  @Output() toggleSideBar = new EventEmitter();

  constructor(private loginService: LoginService) {}

  ngOnInit(): void {
    this.loginService.currentUserData.subscribe({
      next: (userData) => {
        this.userData = userData;
      },
    });
  }

  handleToggleSideBar(): void {
    this.toggleSideBar.emit();
  }
}
