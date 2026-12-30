import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { WeatherApiService } from './weather-api.service';

describe('WeatherApiService', () => {
  let api: WeatherApiService;
  let http: HttpTestingController;

  const pending = () => http.match((request) => request.url.endsWith('/forecast'));

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    api = TestBed.inject(WeatherApiService);
    http = TestBed.inject(HttpTestingController);
  });

  it('cancela a busca anterior quando outra começa', () => {
    api.search('São Paulo', '2026-12-25');
    const [first] = pending();
    api.search('Curitiba', '2026-12-25');
    const [second] = pending();

    expect(first.cancelled).toBe(true);
    second.flush({ location: 'Curitiba' });
    expect(api.result()?.location).toBe('Curitiba');
    expect(api.loading()).toBe(false);
  });

  it('descarta a busca em andamento e o resultado ao ser limpo', () => {
    api.search('São Paulo', '2026-12-25');
    const [request] = pending();
    api.reset();

    expect(request.cancelled).toBe(true);
    expect(api.loading()).toBe(false);
    expect(api.result()).toBeNull();
  });

  it.each([
    [404, 'not-supported'],
    [422, 'bad-date'],
    [500, 'generic'],
  ])('traduz a falha %i em %s', (status, kind) => {
    api.search('São Paulo', '2026-12-25');
    pending()[0].flush(null, { status, statusText: 'falha' });

    expect(api.error()).toBe(kind);
    expect(api.loading()).toBe(false);
  });
});
