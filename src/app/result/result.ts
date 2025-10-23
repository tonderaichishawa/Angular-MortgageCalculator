import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { DataBus } from '../data-bus';

@Component({
  selector: 'app-result',
  imports: [RouterOutlet],
  templateUrl: './result.html',
  styleUrl: './result.css'
})
export class Result implements OnInit{
  constructor(private dataBus: DataBus){}
  displayScreen: string = 'empty';
  router = inject(Router)
  ngOnInit(): void{
    this.dataBus.currentData.subscribe(data => {
      this.displayScreen = data;
      this.screenToDisplay(data);
    })
  }
  screenToDisplay(data: string){
    if(data === 'empty'){
      this.router.navigate(['result/rightContainerE']);
    } else {
      this.router.navigate(['result/rightContainer']);
    }
  }
}
