import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-select',
  imports: [CommonModule],
  templateUrl: './select.component.html',
  styleUrl: './select.component.css'
})
export class SelectComponent implements OnInit {

  @Input() title: string = ""
  @Input() data: any[] = [];
  @Output() selectedValue = new EventEmitter();

  constructor() { }

  ngOnInit(): void {

  }

  detectChanges(event:any) {
    this.selectedValue.emit(event);
  }
}
