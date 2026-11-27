import { Component, inject } from '@angular/core';
import { ToastService, ToastType } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css',
})
export class ToastComponent {
  readonly toastService = inject(ToastService);

  iconBg(type: ToastType): string {
    return {
      success: 'bg-emerald-500/20 text-emerald-400',
      error: 'bg-red-500/20 text-red-400',
      warning: 'bg-amber-500/20 text-amber-400',
    }[type];
  }

  barColor(type: ToastType): string {
    return { success: 'bg-emerald-400', error: 'bg-red-400', warning: 'bg-amber-400' }[type];
  }
}
