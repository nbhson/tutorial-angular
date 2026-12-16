// Có thể import standalone components vào NgModule
@NgModule({
  imports: [CommonModule, ProductCardComponent],
  declarations: [LegacyComponent]
})
export class SharedModule { }
