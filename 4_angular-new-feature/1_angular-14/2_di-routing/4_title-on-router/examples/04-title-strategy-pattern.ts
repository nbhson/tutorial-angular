// Custom title strategy
@Injectable()
export class CustomTitleStrategy extends TitleStrategy {
  private title = inject(Title);

  override buildTitle(snapshot: ActivatedRouteSnapshot): string {
    let pageTitle = snapshot.data['title'];
    if (pageTitle) {
      pageTitle = `MyApp | ${pageTitle}`;
    } else {
      pageTitle = 'MyApp';
    }
    this.title.setTitle(pageTitle);
    return pageTitle;
  }
}

// Config
@NgModule({
  providers: [
    { provide: TitleStrategy, useClass: CustomTitleStrategy }
  ]
})
export class AppModule { }
