import { Component } from '@angular/core';
import { FollowListComponent } from '../follow-list/follow-list.component';

@Component({
  selector: 'app-profile-header',
  imports: [FollowListComponent],
  templateUrl: './profile-header.component.html',
  styleUrl: './profile-header.component.css'
})
export class ProfileHeaderComponent {
  // Estado del modal y pestaña que se abrirá inicialmente.
  followModalOpen = false;
  followModalTab: 'followers' | 'following' = 'followers';

  // Se llama desde los contadores del perfil.
  openFollowModal(tab: 'followers' | 'following'): void {
    this.followModalTab = tab;
    this.followModalOpen = true;
  }

  // Se llama cuando el modal emite el evento "closed".
  closeFollowModal(): void {
    this.followModalOpen = false;
  }
}
