import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { I18nService } from '../../core/i18n/i18n.service';
import { PageMetaService } from '../../core/seo/page-meta.service';
import { About } from '../../sections/about/about';
import { Contact } from '../../sections/contact/contact';
import { Experience } from '../../sections/experience/experience';
import { Hero } from '../../sections/hero/hero';
import { HowIWork } from '../../sections/how-i-work/how-i-work';
import { Numbers } from '../../sections/numbers/numbers';
import { Projects } from '../../sections/projects/projects';
import { Skills } from '../../sections/skills/skills';

@Component({
  selector: 'app-home',
  imports: [Hero, About, Numbers, HowIWork, Experience, Projects, Skills, Contact],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  constructor() {
    const { meta } = inject(I18nService).t();
    inject(PageMetaService).describe({ ...meta, path: '/', type: 'profile' });
  }
}
