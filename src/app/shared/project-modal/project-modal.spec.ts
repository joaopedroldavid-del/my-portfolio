import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';

import { PROJECTS } from '../../core/data/projects';
import { ProjectModal } from './project-modal';

describe('foco preso no modal', () => {
  let fixture: ComponentFixture<ProjectModal>;

  const find = (selector: string) =>
    (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(selector);

  const pressTab = (shiftKey = false) =>
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey }));

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    fixture = TestBed.createComponent(ProjectModal);
    fixture.componentRef.setInput(
      'project',
      PROJECTS.find((project) => project.cities),
    );
    document.body.append(fixture.nativeElement);
    await fixture.whenStable();
  });

  it('volta ao primeiro item depois do último habilitado', () => {
    find('input')?.focus();
    pressTab();

    expect(find('button[type=submit]')?.matches(':disabled')).toBe(true);
    expect(document.activeElement).toBe(find('.pm__close'));
  });

  it('vai ao último item habilitado quando recua a partir do próprio diálogo', () => {
    find('[role=dialog]')?.focus();
    pressTab(true);

    expect(document.activeElement).toBe(find('input'));
  });
});
