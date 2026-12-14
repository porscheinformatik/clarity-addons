import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { environment } from '../../environments/environment';

import { DocumentationComponent } from './documentation.component';
import { InternationalizationComponent } from './internationalization/internationalization.component';

const documentationRoutes: Routes = [
  {
    path: 'documentation',
    redirectTo: `/documentation/${environment.version}/get-started`,
    pathMatch: 'full',
  },
  {
    path: `documentation/${environment.version}`,
    component: DocumentationComponent,
    data: {
      bodyClass: 'layout-documentation',
      browserTitle: 'Documentation',
    },
    children: [
      {
        path: '',
        redirectTo: 'get-started',
        pathMatch: 'full',
      },
      {
        path: 'get-started',
        loadChildren: () => import('./get-started/get-started.module').then(m => m.GetStartedModule),
      },
      {
        path: 'internationalization',
        component: InternationalizationComponent,
        data: {
          browserTitle: 'Internationalization',
        },
      },
      {
        path: 'cards',
        loadChildren: () => import('./demos/cards/cards.demo.module').then(m => m.CardsDemoModule),
        data: {
          browserTitle: 'Cards',
        },
      },
      {
        path: 'charts',
        loadChildren: () => import('./demos/charts/charts.demo.module').then(m => m.ChartsDemoModule),
        data: {
          browserTitle: 'Charts',
        },
      },
      {
        path: 'collapse-expand-section',
        loadChildren: () =>
          import('./demos/collapse-expand-section/collapse-expand-section.demo.module').then(
            m => m.CollapseExpandSectionDemoModule
          ),
        data: {
          browserTitle: 'Collapse/Expand Section',
        },
      },
      {
        path: 'pager',
        loadChildren: () => import('./demos/pager/pager.demo.module').then(m => m.PagerDemoModule),
        data: {
          browserTitle: 'Pager',
        },
      },
      {
        path: 'view-edit-section',
        loadChildren: () =>
          import('./demos/view-edit-section/view-edit-section.demo.module').then(m => m.ViewEditSectionDemoModule),
        data: {
          browserTitle: 'View/Edit Section',
        },
      },
      {
        path: 'page-layouts',
        loadChildren: () => import('./demos/page-layouts/page-layouts.demo.module').then(m => m.PageLayoutsDemoModule),
        data: {
          browserTitle: 'Page layouts',
        },
      },
      {
        path: 'density',
        loadChildren: () => import('./demos/density/density.demo.module').then(m => m.DensityDemoModule),
        data: {
          browserTitle: 'Density',
        },
      },
      {
        path: 'navigation',
        loadChildren: () => import('./demos/navigation/navigation.demo.module').then(m => m.NavigationDemoModule),
        data: {
          browserTitle: 'Navigation',
        },
      },
      {
        path: 'breadcrumb',
        loadChildren: () => import('./demos/breadcrumb/breadcrumb.demo.module').then(m => m.BreadcrumbDemoModule),
        data: {
          browserTitle: 'Breadcrumb',
        },
      },
      {
        path: 'notification',
        loadChildren: () => import('./demos/notification/notification.demo.module').then(m => m.NotificationDemoModule),
        data: {
          browserTitle: 'Notification',
        },
      },
      {
        path: 'numericfield',
        loadChildren: () => import('./demos/numericfield/numericfield.demo.module').then(m => m.NumericFieldDemoModule),
        data: {
          browserTitle: 'Numeric Field',
        },
      },
      {
        path: 'search-field',
        loadChildren: () => import('./demos/search-field/search-field.demo.module').then(m => m.SearchFieldDemoModule),
        data: {
          browserTitle: 'Search Field',
        },
      },
      {
        path: 'summary-area',
        loadChildren: () => import('./demos/summary-area/summary.area.module').then(m => m.SummaryAreaDemoModule),
        data: {
          browserTitle: 'Summary Area',
        },
      },
      {
        path: 'tooltip',
        loadChildren: () => import('./demos/tooltip/tooltip.demo.module').then(m => m.TooltipDemoModule),
        data: {
          browserTitle: 'Tooltip',
        },
      },
      {
        path: 'treetable',
        loadChildren: () => import('./demos/treetable/treetable.demo.module').then(m => m.TreetableDemoModule),
        data: {
          browserTitle: 'Treetable',
        },
      },
      {
        path: 'progress-spinner',
        loadChildren: () =>
          import('./demos/progress-spinner/progress-spinner.demo.module').then(m => m.ProgressSpinnerDemoModule),
        data: {
          browserTitle: 'Progress Spinner',
        },
      },
      {
        path: 'progress-bar',
        loadChildren: () => import('./demos/progress-bar/progress-bar.demo.module').then(m => m.ProgressBarDemoModule),
        data: {
          browserTitle: 'Progress Bar',
        },
      },
      {
        path: 'progress-circle',
        loadChildren: () =>
          import('./demos/progress-circle/progress-circle.demo.module').then(m => m.ProgressCircleDemoModule),
        data: {
          browserTitle: 'Progress Circle',
        },
      },
      {
        path: 'quick-list',
        loadChildren: () => import('./demos/quick-list/quick-list.demo.module').then(m => m.QuickListDemoModule),
        data: {
          browserTitle: 'Quick List',
        },
      },
      {
        path: 'datagrid',
        loadChildren: () => import('./demos/datagrid/datagrid.demo.module').then(m => m.DatagridDemoModule),
        data: {
          browserTitle: 'Datagrid',
        },
      },
      {
        path: 'forms',
        loadChildren: () => import('./demos/forms/forms.demo.module').then(m => m.FormsDemoModule),
        data: {
          browserTitle: 'Forms',
        },
      },
      {
        path: 'keyboard-operation',
        loadChildren: () =>
          import('./demos/keyboard-operation/keyboard-operation.demo.module').then(m => m.KeyboardOperationDemoModule),
        data: {
          browserTitle: 'Keyboard Operation',
        },
      },
      {
        path: 'readonly',
        loadChildren: () => import('./demos/readonly/readonly.demo.module').then(m => m.ReadonlyDemoModule),
        data: {
          browserTitle: 'Readonly',
        },
      },
      {
        path: 'letter-avatar',
        loadChildren: () =>
          import('./demos/letter-avatar/letter-avatar.demo.module').then(m => m.LetterAvatarDemoModule),
        data: {
          browserTitle: 'Letter Avatar',
        },
      },
      {
        path: 'icon-avatar',
        loadChildren: () => import('./demos/icon-avatar/icon-avatar.demo.module').then(m => m.IconAvatarDemoModule),
        data: {
          browserTitle: 'Icon Avatar',
        },
      },
      {
        path: 'location-bar',
        loadChildren: () => import('./demos/location-bar/location-bar.demo.module').then(m => m.LocationBarDemoModule),
        data: {
          browserTitle: 'Location Bar',
        },
      },
      {
        path: 'brand-avatar',
        loadChildren: () => import('./demos/brand-avatar/brand-avatar.demo.module').then(m => m.BrandAvatarDemoModule),
        data: {
          browserTitle: 'Brand Avatar',
        },
      },
      {
        path: 'multilingual-input',
        loadChildren: () =>
          import('./demos/multilingual-input/multilingual-input.demo.module').then(m => m.MultilingualInputDemoModule),
        data: {
          browserTitle: 'Multilingual Input',
        },
      },
      {
        path: 'history',
        loadChildren: () => import('./demos/history/history.demo.module').then(m => m.HistoryDemoModule),
        data: {
          browserTitle: 'History',
        },
      },
      {
        path: 'responsiveness',
        loadChildren: () =>
          import('./demos/responsiveness/responsiveness.demo.module').then(m => m.ResponsivenessDemoModule),
        data: {
          browserTitle: 'Responsiveness',
        },
      },
      {
        path: 'daterangepicker',
        loadChildren: () =>
          import('./demos/daterangepicker/daterangepicker.demo.module').then(m => m.DaterangepickerDemoModule),
        data: {
          browserTitle: 'Daterangepicker',
        },
      },
      {
        path: 'date-time-range-picker',
        loadComponent: () =>
          import('./demos/date-time-range-picker/date-time-range-picker.demo').then(m => m.DateTimeRangePickerDemo),
        data: {
          browserTitle: 'DateTimeRangePicker',
        },
      },
      {
        path: 'html-editor',
        loadChildren: () => import('./demos/html-editor/html-editor.demo.module').then(m => m.HtmlEditorDemoModule),
        data: {
          browserTitle: 'Html-Editor',
        },
      },
      {
        path: 'colors',
        loadChildren: () => import('./demos/colors/colors.demo.module').then(m => m.ColorsDemoModule),
        data: {
          browserTitle: 'Colors',
        },
      },
      {
        path: 'angular-calendar',
        loadChildren: () =>
          import('./demos/angular-calendar/angular-calendar.demo.module').then(m => m.AngularCalendarDemoModule),
        data: {
          browserTitle: 'Angular Calendar',
        },
      },

      {
        path: 'copy-to-clipboard',
        loadChildren: () =>
          import('./demos/copy-to-clipboard/copy-to-clipboard.demo.module').then(m => m.CopyToClipboardDemoModule),
        data: {
          browserTitle: 'Copy to Clipboard',
        },
      },
      {
        path: 'control-warning',
        loadChildren: () =>
          import('./demos/control-warning/control-warning.demo.module').then(m => m.ControlWarningDemoModule),
        data: {
          browserTitle: 'Control Warning',
        },
      },
      {
        path: 'keyboard-nav',
        loadChildren: () => import('./demos/keyboard-nav/keyboard-nav.demo.module').then(m => m.KeyboardNavDemoModule),
        data: {
          browserTitle: 'Keyboard Navigation',
        },
      },
      {
        path: 'image-gallery',
        loadChildren: () =>
          import('./demos/image-gallery/image-gallery.demo.module').then(m => m.ImageGalleryDemoModule),
        data: {
          browserTitle: 'Image Gallery',
        },
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(documentationRoutes)],
  exports: [RouterModule],
})
export class DocumentationRoutingModule {}
