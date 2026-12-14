import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ItemService } from '../../core/services/item.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-item-form',
  styleUrl: './item-form.css',
  templateUrl: './item-form.html',
})
export class ItemForm {
  private readonly fb = inject(FormBuilder);
  private readonly itemService = inject(ItemService);

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0.01)]],
  });

  subimitted = signal(false);
  error = signal(false);

  submit() {
    if (this.form.invalid) {
      return;
    }

    this.itemService.create(this.form.getRawValue()).subscribe({
      next: () => {
        this.subimitted.set(true);
        this.error.set(false);
        this.form.reset({ name: '', price: 0 });
      },
      error: () => {
        this.subimitted.set(false);
        this.error.set(true);
      },
    });
  }
}
