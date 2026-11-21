import { Component, OnInit } from "@angular/core";
import { Subject } from "rxjs";

@Component({
  selector: "app-product",
  templateUrl: "./product.component.html",
  styleUrls: ["./product.component.scss"],
})
export class ProductComponent implements OnInit {
  grandTotal$ = new Subject<number>();
  constructor() {}

  ngOnInit(): void {
    this.grandTotal$.subscribe({
      next: (grandTotal) => {
        console.log(grandTotal);
      },
    });
  }

  calculate(): void {
    this.grandTotal$.next(Math.random() * 1000);
  }
}
