import { Component, signal } from '@angular/core';
import { LeftContainer } from "./left-container/left-container";
import { Result } from "./result/result";
@Component({
  selector: 'app-root',
  imports: [LeftContainer, Result, Result],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MortageCalculator');
}