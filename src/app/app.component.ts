import { Component } from '@angular/core';
import { HeaderComponent } from "./header/header.component";
import { UserComponent } from "./user/user.component";
import { DUMMY_USERS } from './dummy-users';

//Course notes --
// A compoment decorator adds metadata to the class

@Component({ 
  // Tells angular for which elements this component is responsible
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, UserComponent],
  // Points to the HTML and CSS files used by this component
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
}


