{
  path: 'dashboard',
  providers: [
    provideExperimentalWebMcpTools([
      {
        name: 'exportDashboardReports',
        description: 'Xuất báo cáo analytics',
        execute: () => { /* gọi service xuất báo cáo */ }
      }
    ])
  ]
}
