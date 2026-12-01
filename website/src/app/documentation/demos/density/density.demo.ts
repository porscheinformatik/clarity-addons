/*
 * Copyright (c) 2018-2026 Porsche Informatik. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */
import { Component, DOCUMENT, Inject } from '@angular/core';
import { ClarityDocComponent } from '../clarity-doc';
import { DocWrapper } from '../_doc-wrapper/doc-wrapper';
import { CodeSnippet } from '../../../utils/code-snippet';

const HTML_EXAMPLE = `
<html lang="en" clr-density="compact">
  ...
</html>
`;

const TS_EXAMPLE = `
import { DOCUMENT, Inject, Injectable } from '@angular/core';

export type Density = 'regular' | 'compact';

@Injectable({ providedIn: 'root' })
export class DensityService {
  constructor(@Inject(DOCUMENT) private document: Document) {}

  setDensity(density: Density): void {
    this.document.documentElement.setAttribute('clr-density', density);
  }
}
`;

const MENU_EXAMPLE = `
<a class="nav-link nav-icon" role="button" tabindex="0" aria-label="Toggle density" (click)="toggleDensity()">
  <cds-icon [shape]="density === 'compact' ? 'ca-compact' : 'portrait'"></cds-icon>
</a>
`;

const ICON_EXAMPLE = `
import { ClarityIcons, portraitIcon } from '@clr/angular';
import { compactIcon } from '@porscheinformatik/clr-addons';

ClarityIcons.addIcons(portraitIcon, compactIcon);
`;

@Component({
  selector: 'clr-density-demo-docu',
  templateUrl: './density.demo.html',
  host: {
    '[class.content-area]': 'true',
    '[class.dox-content-panel]': 'true',
  },
  imports: [DocWrapper, CodeSnippet],
})
export class DensityDemo extends ClarityDocComponent {
  htmlExample = HTML_EXAMPLE;
  tsExample = TS_EXAMPLE;
  menuExample = MENU_EXAMPLE;
  iconExample = ICON_EXAMPLE;

  constructor(@Inject(DOCUMENT) private document: Document) {
    super('density');
  }

  get density(): string {
    return this.document.documentElement.getAttribute('clr-density') ?? 'regular';
  }

  setDensity(density: string): void {
    this.document.documentElement.setAttribute('clr-density', density);
  }
}
