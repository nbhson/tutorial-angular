// tsconfig.json - loose checking
{
  "angularCompilerOptions": {
    "strictTemplates": false  // Ít error checking
  }
}

// Template errors chỉ xuất hiện khi chạy
@Component({
  template: `<p>{{ nonExistentProperty }}</p>` // ❌ Runtime error!
})
export class MyComponent {}
