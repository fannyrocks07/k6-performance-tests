export const BASE_URL = __ENV.PERF_BASE_URL || 'https://quickpizza.grafana.com';

export const thresholds = {
  http_req_failed: ['rate<0.01'],
  http_req_duration: ['p(95)<500'],
  checks: ['rate>0.99'],
};
