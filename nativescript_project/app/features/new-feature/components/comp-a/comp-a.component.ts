import { Component } from '@angular/core';
import { GlobalService } from '../../../../services/global.service';

@Component({
  selector: 'ns-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent {
  items = ['Elemento 1', 'Elemento 2', 'Elemento 3'];
  constructor(private gs: GlobalService) {
    // usando servicio global
    console.log('Valor servicio:', gs.getValue());
  }
}