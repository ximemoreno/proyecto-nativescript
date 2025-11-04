import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {
  private val = 'valor inicial';
  getValue() { return this.val; }
  setValue(v: string) { this.val = v; }
}