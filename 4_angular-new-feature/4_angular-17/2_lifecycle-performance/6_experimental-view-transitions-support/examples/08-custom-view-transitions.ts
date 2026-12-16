provideRouter(routes, withViewTransitions({
  onViewTransitionCreated: ({ transition, from, to }) => {
    // Chạy trong injection context
    console.log('Transition:', from, '->', to, transition);
    // Có thể dùng skipTransition() cho fragment navigation / reduced-motion,
    // hoặc document.startViewTransition tùy browser
  },
}))
