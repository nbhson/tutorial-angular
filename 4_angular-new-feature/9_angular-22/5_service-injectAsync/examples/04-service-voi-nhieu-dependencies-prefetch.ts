import { Service, inject, injectAsync } from '@angular/core';
import { onIdle } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Service()
export class DashboardService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private auth = inject(AuthService);

  // Dependency nặng, lazy-load + prefetch khi browser idle
  private chartEngine = injectAsync(
    () => import('./chart-engine').then(m => m.ChartEngine),
    { prefetch: onIdle() }
  );

  async getDashboardData(): Promise<DashboardData> {
    if (!this.auth.isAuthenticated()) {
      this.router.navigate(['/login']);
      throw new Error('Chưa được xác thực');
    }

    return firstValueFrom(this.http.get<DashboardData>('/api/dashboard'));
  }

  async renderChart(data: DataPoint[]) {
    const engine = await this.chartEngine();
    return engine.render(data);
  }
}
