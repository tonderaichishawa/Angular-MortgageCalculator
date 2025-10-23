import { Component, OnInit } from '@angular/core';
import { DataBus } from '../../data-bus';

@Component({
  selector: 'app-right-container',
  imports: [],
  templateUrl: './right-container.html',
  styleUrl: './right-container.css'
})
export class RightContainer implements OnInit{
  monthlyPayment : string = '0';
  totalPayment : string = '0';
  constructor(private dataBus: DataBus){}
  ngOnInit(): void {
    this.dataBus.currentResult.subscribe(result => {
      if (result){
        this.monthlyPayment = result[0].toString();
        this.totalPayment = result[1].toString();
      }
      this.totalPayment = this.dataBus.SortAmount(this.totalPayment);
      this.monthlyPayment = this.dataBus.SortAmount(this.monthlyPayment);
    });
  }
}
