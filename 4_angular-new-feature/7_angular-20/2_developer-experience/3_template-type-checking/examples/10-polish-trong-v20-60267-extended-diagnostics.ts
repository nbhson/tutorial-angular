// tsconfig.json - strict checking
{
  "angularCompilerOptions": {
    "strictTemplates": true  // Build-time error checking
  }
}

// Template errors xuất hiện khi build
@Component({
  template: `<p>{{ nonExistentProperty }}</p>` // ❌ Build error!
})
export class MyComponent {}
