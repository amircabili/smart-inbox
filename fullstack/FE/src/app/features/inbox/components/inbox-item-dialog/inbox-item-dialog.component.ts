import { Component, Inject, inject, ChangeDetectionStrategy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { PrescriptionRequest } from '../../../../core/models/prescription-request.model';
import { InboxStore } from '../../inbox.store';
import { PrescriptionReplyApiService } from '../../../../core/services/api/prescription-reply-api.service';
import { PrescriptionRequestsApiService } from '../../../../core/services/api/prescription-requests-api.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { formatTimestamp } from '../../../../core/utils/time-format.util';
import { getPrescriptionRequestIcon, getPrescriptionRequestFallbackIcon } from '../../../../core/utils/icon.util';

@Component({
  selector: 'app-inbox-item-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatTooltipModule,
  ],
  templateUrl: './inbox-item-dialog.component.html',
  styleUrl: './inbox-item-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InboxItemDialogComponent {
  private dialogRef = inject(MatDialogRef<InboxItemDialogComponent>);
  private store = inject(InboxStore);
  private prescriptionReplyApiService = inject(PrescriptionReplyApiService);
  private prescriptionRequestsApiService = inject(PrescriptionRequestsApiService);
  private notificationService = inject(NotificationService);
  private cdr = inject(ChangeDetectorRef);

  request: PrescriptionRequest;
  replyControl = new FormControl<string>('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(1)],
  });
  showReplyForm = false;
  isSendingReply = false;

  constructor(@Inject(MAT_DIALOG_DATA) data: PrescriptionRequest) {
    this.request = data;
  }

  getIconPath(): string {
    return getPrescriptionRequestIcon(this.request.type);
  }

  getFormattedTimestamp(): string {
    return formatTimestamp(this.request.timestampIso);
  }

  getFallbackIcon(): string {
    return getPrescriptionRequestFallbackIcon(this.request.type);
  }

  onImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    img.style.display = 'none';
  }

  toggleRead(): void {
    const newReadState = !this.request.isRead;
    this.prescriptionRequestsApiService
      .updateRequest(this.request.id, { isRead: newReadState })
      .subscribe({
        next: (updatedRequest) => {
          this.store.toggleRead(this.request.id);
          this.request = updatedRequest;
          this.cdr.markForCheck();
          this.notificationService.info(
            updatedRequest.isRead ? 'Marked as read' : 'Marked as unread'
          );
        },
        error: () => {
          this.notificationService.error('Failed to update read status');
        },
      });
  }

  openReplyForm(): void {
    this.showReplyForm = true;
    this.cdr.markForCheck();
  }

  sendReply(): void {
    if (this.replyControl.invalid || !this.replyControl.value.trim()) {
      this.notificationService.warn('Please enter a reply message');
      this.replyControl.markAsTouched();
      this.cdr.markForCheck();
      return;
    }

    this.isSendingReply = true;
    this.replyControl.disable();
    this.cdr.markForCheck();
    this.prescriptionReplyApiService
      .sendReply({
        requestId: this.request.id,
        message: this.replyControl.value.trim(),
      })
      .subscribe({
        next: () => {
          this.notificationService.success('Reply sent successfully');
          this.isSendingReply = false;
          this.replyControl.enable();
          this.replyControl.reset();
          this.cdr.markForCheck();
          this.dialogRef.close('refresh');
        },
        error: () => {
          this.notificationService.error('Failed to send reply');
          this.isSendingReply = false;
          this.replyControl.enable();
          this.cdr.markForCheck();
        },
      });
  }

  close(): void {
    this.dialogRef.close();
  }
}

