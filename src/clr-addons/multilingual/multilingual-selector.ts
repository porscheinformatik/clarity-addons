import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy, HostBinding } from '@angular/core';
import { angleIcon, ClarityIcons, ClrDropdownModule, ClrIcon, ClrIfOpen, ClrPopoverContent } from '@clr/angular';
import { ClrDropdownOverflowDirective } from '../dropdown/clr-dropdown-overflow.directive';
import { KeyValuePipe } from '@angular/common';

ClarityIcons.addIcons(angleIcon);

@Component({
  selector: 'clr-multilingual-selector',
  template: `
    <div>
      @if (iconOnly) {
        <span
          class="btn btn-outline btn-sm clr-multilingual-button clr-multilingual-icon-only"
          data-testid="multilingual-selector-icon-only"
        >
          @if (getIconShape(selectedLang); as selectedIconShape) {
            <cds-icon [shape]="selectedIconShape" [attr.title]="getIconTooltip(selectedLang)"></cds-icon>
          }
        </span>
      } @else {
        <clr-dropdown [clrCloseMenuOnItemClick]="true">
          <button
            type="button"
            class="btn btn-outline btn-sm clr-multilingual-button"
            clrDropdownTrigger
            [disabled]="disabled"
            data-testid="multilingual-selector-trigger"
          >
            {{ selectedLang }}
            @if (getIconShape(selectedLang); as selectedIconShape) {
              <cds-icon [shape]="selectedIconShape" [attr.title]="getIconTooltip(selectedLang)"></cds-icon>
            }
            <cds-icon shape="angle" direction="down"></cds-icon>
          </button>
          <clr-dropdown-menu *clrIfOpen data-testid="multilingual-selector-menu">
            @for (text of texts | keyvalue; track text) {
              @if (text.key !== selectedLang) {
                <div
                  class="clr-multilingual-dd-entry"
                  clrDropdownItem
                  (click)="selectedLangChange.emit(text.key)"
                  [attr.data-testid]="'multilingual-selector-option-' + text.key"
                >
                  <span class="label"
                    >{{ text.key }}
                    @if (getIconShape(text.key); as iconShape) {
                      <cds-icon [shape]="iconShape" [attr.title]="getIconTooltip(text.key)"></cds-icon>
                    }</span
                  >{{ text.value }}
                </div>
              }
            }
          </clr-dropdown-menu>
        </clr-dropdown>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [ClrDropdownModule, ClrIcon, ClrIfOpen, ClrPopoverContent, ClrDropdownOverflowDirective, KeyValuePipe],
})
export class ClrMultilingualSelector {
  @HostBinding('class.clr-multilingual-selector-icon-only')
  get isIconOnly(): boolean {
    return !!this.iconOnly;
  }

  @Input() disabled: boolean;
  @Input() iconOnly: boolean;
  @Input() icons: Map<string, string>;
  @Input() iconTooltips: Map<string, string>;
  @Input() texts: Map<string, string>;
  @Input() selectedLang: string;
  @Output() selectedLangChange = new EventEmitter<string>();

  getIconShape(lang: string): string {
    if (!this.icons || !lang) {
      return undefined;
    }
    return this.icons.get(lang) || this.icons.get(lang.toUpperCase()) || this.icons.get(lang.toLowerCase());
  }

  getIconTooltip(lang: string): string {
    if (!this.iconTooltips || !lang) {
      return undefined;
    }
    return (
      this.iconTooltips.get(lang) ||
      this.iconTooltips.get(lang.toUpperCase()) ||
      this.iconTooltips.get(lang.toLowerCase())
    );
  }
}
