import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FundoNeblinaComponent } from '../components/fundo-neblina/fundo-neblina.component';

@Component({
  imports: [RouterOutlet, FundoNeblinaComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
