import { Component, OnInit } from "@angular/core";
import { interval, Subject } from "rxjs";
import { mergeMap, scan } from "rxjs/operators";

@Component({
  selector: "app-product",
  templateUrl: "./product.component.html",
  styleUrls: ["./product.component.scss"],
})
export class ProductComponent implements OnInit {
  grandTotal$ = new Subject<number>();
  constructor() {}

  ngOnInit(): void {
    this.grandTotal$.pipe(mergeMap((total) => interval(1000).pipe(scan((acc, value) => acc + value, total)))).subscribe({
      next: (grandTotal) => {
        console.log(grandTotal);
      },
    });
  }
  // những phần còn lại giống như bản ở trên
}
