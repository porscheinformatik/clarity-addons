/*
 * Copyright (c) 2018-2026 Porsche Informatik. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */

import { NgModule } from '@angular/core';
import { ClrBackButtonModule } from './back-button';
import { ClrBreadcrumbModule } from './breadcrumb';
import { ClrCollapseExpandSectionModule } from './collapse-expand-section';
import { ClrContentPanelModule } from './content-panel';
import { ClrSiblingNavigationModule } from './sibling-navigation';
import { ClrDataListValidatorModule } from './data-list-validator';
import { ClrDateTimeModule } from './date-time-container';
import { ClrDotPagerModule } from './dot-pager';
import { ClrFlowBarModule } from './flow-bar';
import { ClrGenericQuickListModule } from './generic-quick-list';
import { ClrIconAvatarModule } from './icon-avatar';
import { ClrLetterAvatarModule } from './letter-avatar';
import { ClrMainNavGroupModule } from './main-nav-group';
import { ClrMultilingualModule } from './multilingual';
import { ClrNotificationModule } from './notification';
import { ClrNumericFieldModule } from './numericfield';
import { ClrPagedSearchResultListModule } from './paged-search-result-list';
import { ClrPagerModule } from './pager';
import { ClrProgressSpinnerModule } from './progress-spinner';
import { ClrQuickListModule } from './quick-list';
import { ClrSearchFieldModule } from './searchfield';
import { ClrTreetableModule } from './treetable';
import { ClrViewEditSectionModule } from './view-edit-section';
import { ClrHistoryModule } from './history';
import { ClrAutocompleteOffModule } from './autocomplete-off';
import { ClrBrandAvatarModule } from './brand-avatar';
import { ClrLocationBarModule } from './location-bar';
import { ClrFormModule } from './abstract-form-component';
import { ClrDropdownOverflowModule } from './dropdown';
import {
  ClrDatagridColumnReorderModule,
  ClrDatagridCustomViewsComponent,
  ClrDatagridFilterManagerComponent,
  ClrDatagridPlaceholderText,
  ClrDatagridStatePersistenceModule,
  ClrDateFilterModule,
  ClrEnumFilterModule,
  ClrNumericFilterModule,
  ClrStringFilterModule,
} from './datagrid';
import { ClrDaterangepickerModule } from './daterangepicker';
import { ClrIfWarningModule } from './clr-control-warning/if-warning.module';
import { ClrActionPanelModule } from './action-panel';
import { ClrReadonlyDirectiveModule } from './readonly/readonly.module';
import { ClrFocusFirstInvalidFieldDirective } from './focus-first-invalid-field';
import { ClrControlEnterSubmitDirective } from './control-enter-submit';
import { ClrKeyboardNavCtrlArrowDirective } from './keyboard-nav/clr-keyboard-nav-ctrl-arrow.directive';
import { ClrKeyboardNavAltMnemonicDirective } from './keyboard-nav/clr-keyboard-nav-alt-mnemonic.directive';
import { ClrImageGalleryModule } from './image-gallery';
import { ClrProgressBarModule } from './progress-bar';
import { ClrProgressCircleModule } from './progress-circle';
import { CngInputSuffixDirective } from './input-suffix';

/**
 * @deprecated Compatibility wrapper for NgModule-based consumers. Import the standalone components, directives and feature modules you need directly instead.
 */
@NgModule({
  imports: [
    ClrFocusFirstInvalidFieldDirective,
    ClrControlEnterSubmitDirective,
    ClrKeyboardNavCtrlArrowDirective,
    ClrKeyboardNavAltMnemonicDirective,
    CngInputSuffixDirective,
    ClrDatagridPlaceholderText,
    ClrDatagridFilterManagerComponent,
    ClrDatagridCustomViewsComponent,
  ],
  exports: [
    ClrViewEditSectionModule,
    ClrPagerModule,
    ClrDotPagerModule,
    ClrPagedSearchResultListModule,
    ClrCollapseExpandSectionModule,
    ClrBreadcrumbModule,
    ClrMainNavGroupModule,
    ClrContentPanelModule,
    ClrSiblingNavigationModule,
    ClrNotificationModule,
    ClrFlowBarModule,
    ClrBackButtonModule,
    ClrNumericFieldModule,
    ClrSearchFieldModule,
    ClrTreetableModule,
    ClrProgressSpinnerModule,
    ClrDateTimeModule,
    ClrQuickListModule,
    ClrIconAvatarModule,
    ClrLetterAvatarModule,
    ClrMultilingualModule,
    ClrGenericQuickListModule,
    ClrDataListValidatorModule,
    ClrHistoryModule,
    ClrAutocompleteOffModule,
    ClrBrandAvatarModule,
    ClrLocationBarModule,
    ClrFormModule,
    ClrDropdownOverflowModule,
    ClrDatagridStatePersistenceModule,
    ClrEnumFilterModule,
    ClrDateFilterModule,
    ClrStringFilterModule,
    ClrNumericFilterModule,
    ClrDaterangepickerModule,
    ClrIfWarningModule,
    ClrActionPanelModule,
    ClrReadonlyDirectiveModule,
    ClrDatagridColumnReorderModule,
    ClrFocusFirstInvalidFieldDirective,
    ClrControlEnterSubmitDirective,
    ClrKeyboardNavCtrlArrowDirective,
    ClrKeyboardNavAltMnemonicDirective,
    ClrImageGalleryModule,
    ClrProgressBarModule,
    ClrProgressCircleModule,
    CngInputSuffixDirective,
    ClrDatagridPlaceholderText,
    ClrDatagridFilterManagerComponent,
    ClrDatagridCustomViewsComponent,
  ],
})
export class ClrAddonsModule {}
