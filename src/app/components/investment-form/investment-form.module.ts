import { NgModule } from '@angular/core';
import { InvestmentFormComponent } from './investment-form.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [InvestmentFormComponent],
  imports: [FormsModule],
  exports: [InvestmentFormComponent],
})
export class InvestmentFormModule {}
