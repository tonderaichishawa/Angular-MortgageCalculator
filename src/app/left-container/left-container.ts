import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DataBus } from '../data-bus';
@Component({
  selector: 'app-left-container',
  imports: [CommonModule, FormsModule],
  templateUrl: './left-container.html',
  styleUrl: './left-container.css'
})
export class LeftContainer implements OnInit{
  constructor(private dataBus: DataBus){}
  mortgageAmount: string = '';
  mortgageTerm: string = '';
  interestRate: string = '';
  mortgageType: string = '';
  ngOnInit(): void {
  }
  calculate(){ 
    if (this.mortgageAmount && this.mortgageTerm && this.interestRate && this.mortgageType){
      this.dataBus.changeData('occuipied');
      this.dataBus.mortgageCalculator(this.mortgageAmount, this.mortgageTerm, this.interestRate, this.mortgageType);
    }
  }
  clear(){
    this.mortgageAmount = '';
    this.mortgageTerm = '';
    this.interestRate = '';
    this.mortgageType = ''; 
    this.dataBus.changeData('empty');
  }
}