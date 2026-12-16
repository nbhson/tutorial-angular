@Component({
  selector: 'app-svg-link',
  template: `
    <!-- v22: href/xlink:href động trên SVG <a> được sanitize như HTML <a> -->
    <svg>
      <a [href]="externalUrl()" [attr.xlink:href]="externalUrl()">Mở</a>
    </svg>
  `
})
export class SvgLinkComponent {
  externalUrl = signal('https://docs.angular.io');
}
