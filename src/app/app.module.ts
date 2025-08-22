import { NgModule } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { InvestmentResultComponent } from './components/investment-result/investment-result.component';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { InvestmentFormModule } from './components/investment-form/investment-form.module';

@NgModule({
  declarations: [HeaderComponent, InvestmentResultComponent, AppComponent],
  imports: [BrowserModule, InvestmentFormModule],
  bootstrap: [AppComponent],
})
export class AppModule {}
