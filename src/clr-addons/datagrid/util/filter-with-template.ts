import { TemplateRef } from '@angular/core';

/**
 * Datagrid filters can implement this interface to be editable in the filter manager (clr-datagrid-filter-manager).
 * The template is rendered with the filter instance as context, so it has to be declared by the filter itself.
 */
export interface ClrFilterWithTemplate {
  readonly filterTemplate: TemplateRef<unknown>;
}
