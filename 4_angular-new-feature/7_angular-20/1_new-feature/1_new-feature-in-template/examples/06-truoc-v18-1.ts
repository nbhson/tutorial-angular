// Component class - phải thêm logic
export class App {
  readonly attacks = [
    { magicDamage: 10 },
    { physicalDamage: 10 },
    { magicDamage: 10, physicalDamage: 10 },
  ];

  // Phải tạo method trong class
  hasMagicDamage(attack: any): boolean {
    return 'magicDamage' in attack;
  }

  hasPhysicalDamage(attack: any): boolean {
    return 'physicalDamage' in attack;
  }
}
