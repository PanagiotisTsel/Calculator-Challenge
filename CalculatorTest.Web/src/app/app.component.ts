import { Component } from '@angular/core';
import { CalculatorService, OperationResult } from './calculator.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  start = 0;
  amount = 0;

  modalOpen = false;
  modalTitle = '';
  modalFooterText = '';
  modalResult?: number;
  modalError?: string;

  constructor(private calculator: CalculatorService) {}

  open(operation: 'Add' | 'Subtract') {

    this.modalOpen = true;
    this.modalError = undefined;
    this.modalResult = undefined;

    if (operation === 'Add') {
      this.modalTitle = 'Add';
      this.modalFooterText = 'Done';

      this.calculator.add(this.start, this.amount).subscribe({
        next: (r: OperationResult) => (this.modalResult = r.result),
        error: (e: unknown) => (this.modalError = this.toError(e))
      });
    } else {

      this.modalTitle = 'Subtract';
      this.modalFooterText = 'Done';

      this.calculator.subtract(this.start, this.amount).subscribe({
        next: (r: OperationResult) => (this.modalResult = r.result),
        error: (e: unknown) => (this.modalError = this.toError(e))
      });
    }
  }


  closeModal() {
    this.modalOpen = false;
  }

  private toError(e: unknown): string {
    if (!e) return 'Unknown error';
    if (typeof e === 'string') return e;

    const anyE = e as any;
    return anyE?.error ?? anyE?.message ?? 'Request failed';
  }
}


