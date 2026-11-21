// MenuBehavior là standalone directive (xem Ví dụ 2)
@Component({
  selector: 'admin-menu',
  template: 'admin-menu.html',
  hostDirectives: [{
    directive: MenuBehavior,
    inputs: ['menuId: id'],        // Rename menuId → id
    outputs: ['menuClosed: closed'], // Rename menuClosed → closed
  }],
})
export class AdminMenu { }
