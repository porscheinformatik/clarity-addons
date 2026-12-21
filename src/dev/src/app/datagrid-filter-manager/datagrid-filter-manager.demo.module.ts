/*
 * Copyright (c) 2018-2026 Porsche Informatik. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { DatagridFilterManagerDemo } from './datagrid-filter-manager.demo';

@NgModule({
  imports: [RouterModule.forChild([{ path: '', component: DatagridFilterManagerDemo }]), DatagridFilterManagerDemo],
  exports: [DatagridFilterManagerDemo],
})
export class DatagridFilterManagerDemoModule {}
