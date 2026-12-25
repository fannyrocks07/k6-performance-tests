import http from 'k6/http';
import { check, sleep } from 'k6';
import { BASE_URL, thresholds } from '../lib/config.js';

export const options = {
  vus: 2,
  stages: [
    { duration: '10s', target: 2 },
    { duration: '5s', target: 20 },
    { duration: '20s', target: 20 },
    { duration: '10s', target: 0 },
  ],
  
  thresholds: { ...thresholds, http_req_duration: ['p(95)<1000'] },
};

export default function () {
  const res = http.get(BASE_URL);
  check(res, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}
