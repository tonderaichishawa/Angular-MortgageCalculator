import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DataBus {
  private dataSource = new BehaviorSubject<string>('empty');
  currentData = this.dataSource.asObservable();
  private resultSource = new BehaviorSubject<any>(null);
  currentResult = this.resultSource.asObservable();
  changeData(data: string){
    this.dataSource.next(data);
  }
  SortAmount(value: string){
    let len = value.length;
    if ('.' === value.charAt(len - 3)){
      let amount = value.split('.');
      let intPart = amount[0];
      let decimalPart = amount[1];
      let regex = /\B(?=(\d{3})+(?!\d))/g;
      intPart = intPart.replace(regex, ',');
      value = intPart + '.' + decimalPart;
    }
    return value;
  }
  mortgageCalculator(mortgageAmount: string, mortgageTerm: string, interestRate: string, mortgageType: string){
    let r = parseFloat(interestRate) / 100 /12; // monthly interest rate 
    let n = parseInt(mortgageTerm) * 12; // number of payments
    let P = parseFloat(mortgageAmount); // principal
    let M = 0; // monthly payment
    let Result = [];
    let totalPayment = 0;
    M = P * r * Math.pow((1 + r), n) / (Math.pow((1 + r), n) - 1);
    if (mortgageType === 'repayment'){
      Result.push(M.toFixed(2));
      totalPayment = M * n;
      Result.push(totalPayment.toFixed(2));
      this.resultSource.next(Result);
    }else {
      totalPayment = M * n;
      let totalInterest = (totalPayment * 0.94) - P;
      M = M * 0.94;
      Result.push(M.toFixed(2));
      Result.push(totalInterest.toFixed(2));
      this.resultSource.next(Result);
    }
  }
}
