// shared.module.ts — kieu cu
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserCardComponent } from './user-card.component';
import { HighlightDirective } from './highlight.directive';
import { TruncatePipe } from './truncate.pipe';

@NgModule({
  declarations: [UserCardComponent, HighlightDirective, TruncatePipe],
  imports: [CommonModule],
  exports: [UserCardComponent, HighlightDirective, TruncatePipe],
})
export class SharedModule {}
