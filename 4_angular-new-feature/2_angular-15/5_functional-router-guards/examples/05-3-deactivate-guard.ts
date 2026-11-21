export const unsavedChangesGuard: CanDeactivateFn<EditProfileComponent> = (
  component,
  currentRoute,
  currentState,
  nextState
) => {
  if (component.hasUnsavedChanges) {
    return confirm('Bạn có thay đổi chưa lưu. Bạn có muốn rời đi?');
  }
  return true;
};

// Route config
const routes: Routes = [
  {
    path: 'edit-profile',
    component: EditProfileComponent,
    canDeactivate: [unsavedChangesGuard]
  }
];
