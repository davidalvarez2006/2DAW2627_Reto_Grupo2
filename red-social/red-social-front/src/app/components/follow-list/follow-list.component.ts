import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-follow-list',
  imports: [],
  templateUrl: './follow-list.component.html',
  styleUrl: './follow-list.component.css'
})
export class FollowListComponent {
  // Valores que recibe del componente ProfileHeader.
  @Input() isOpen = false;
  @Input() initialTab: 'followers' | 'following' = 'followers';

  // Evento que avisa al componente padre de que debe cerrar el modal.
  @Output() closed = new EventEmitter<void>();

  activeTab: 'followers' | 'following' = 'followers';

  // Cuando cambian los valores recibidos, selecciona la pestaña inicial.
  ngOnChanges(): void {
    if (this.isOpen) {
      this.activeTab = this.initialTab;
    }
  }

  // Cambia la pestaña al pulsar "Seguidores" o "Seguidos".
  selectTab(tab: 'followers' | 'following'): void {
    this.activeTab = tab;
  }

  // Emite el evento que escucha ProfileHeader.
  close(): void {
    this.closed.emit();
  }
}
