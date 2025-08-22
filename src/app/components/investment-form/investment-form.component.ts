import { Component, inject } from '@angular/core';
import { InvestmentService } from './../../services/investment.service';

@Component({
  selector: 'app-investment-form',
  templateUrl: './investment-form.component.html',
  styleUrl: './investment-form.component.css',
})
export class InvestmentFormComponent {
  data = {
    initialInvestment: '',
    annualInvestment: '',
    expectedReturn: '',
    duration: '',
  };

  investmentService = inject(InvestmentService);

  onSubmit() {
    this.investmentService.calculateInvestmentResults(this.data);
    this.resetForm();
  }

  resetForm() {
    this.data = {
      initialInvestment: '',
      annualInvestment: '',
      expectedReturn: '',
      duration: '',
    };
  }
}
