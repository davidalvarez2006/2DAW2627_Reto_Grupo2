import { Component } from '@angular/core';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { ProfileHeaderComponent } from '../../components/profile-header/profile-header.component';
import { ProfilePostsComponent } from '../../components/profile-posts/profile-posts.component';

@Component({
  selector: 'app-profile',
  imports: [SidebarComponent, ProfileHeaderComponent, ProfilePostsComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

}
