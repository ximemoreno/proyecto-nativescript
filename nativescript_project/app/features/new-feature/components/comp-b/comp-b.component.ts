import { Component, OnInit } from '@angular/core';
import { isAndroid } from '@nativescript/core';
import { GlobalService } from '../../../../services/global.service';

@Component({
  selector: 'ns-comp-b',
  templateUrl: './comp-b.component.html',
})
export class CompBComponent implements OnInit {
  platformValue = 'no asignado';
  constructor(private gs: GlobalService) {
    // usar servicio global
    gs.setValue('modificado por CompB');
  }

  ngOnInit() {
    if (isAndroid) {
      this.platformValue = 'valor asignado SOLO en Android';
    }
  }
}