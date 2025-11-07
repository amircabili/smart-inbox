import { Component } from '@angular/core';
import { InboxPanelComponent } from '../../components/inbox-panel/inbox-panel.component';

@Component({
  selector: 'app-inbox-page',
  standalone: true,
  imports: [InboxPanelComponent],
  template: ` <app-inbox-panel></app-inbox-panel> `,
  styles: [],
})
export class InboxPageComponent {}

