import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  OnChanges,
  output,
  signal,
  SimpleChanges,
} from '@angular/core';
import {
  curveMonotoneX,
  format as d3format,
  line as d3line,
  max as d3max,
  min as d3min,
  scaleLinear as d3scaleLinear,
  ScaleLinear,
  scalePoint as d3scalePoint,
  ScalePoint,
  select as d3select,
  Selection,
} from 'd3';
import { ERROR_ALERT_MESSAGE, ERROR_ALERT_TYPE, NO_ITEMS_ALERT_TYPE, NO_ITEMS_MESSAGE } from '../constants';
import { toChartColor } from '../utils';
import { ChartLegendItem, ChartLegendComponent } from '../chart-legend/chart-legend.component';
import { XYChartPoint, XYChartSeries, XYChartValue } from '../shared/xy-chart.types';
import { renderDots } from '../shared/d3-dots';
import { mergeXKeys } from '../shared/merge-x-keys';
import { drawXYAxes, styleGridLines } from '../shared/d3-chart-axes';
import { ChartBase } from '../shared/chart-base';
import { WindowResizeDirective } from '../directives/window-resize.directive';
import { ChartTooltipComponent } from '../chart-tooltip/chart-tooltip.component';
import { OutsideClickDirective } from '../directives/outside-click.directive';
import { ChartSkeletonComponent } from '../shared/skeleton/bar-chart-skeleton/chart-skeleton.component';
import { ChartAlertOverlayComponent } from '../chart-alert-overlay/chart-alert-overlay.component';
import { ChartExportButtonComponent } from '../chart-export/chart-export-button.component';
import { DecimalPipe } from '@angular/common';

// Re-exported as chart-specific aliases for backward compatibility
export type {
  XYChartPoint as LineChartPoint,
  XYChartSeries as LineChartSeries,
  XYChartValue as LineChartValue,
} from '../shared/xy-chart.types';

type LineChartSelectedPoint = XYChartPoint & {
  seriesKey: string;
  seriesLabel: string;
  color: string;
};

@Component({
  selector: 'clr-line-chart',
  templateUrl: './line-chart.component.html',
  styleUrls: ['./line-chart.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    WindowResizeDirective,
    ChartTooltipComponent,
    OutsideClickDirective,
    ChartSkeletonComponent,
    ChartAlertOverlayComponent,
    ChartLegendComponent,
    ChartExportButtonComponent,
    DecimalPipe,
  ],
})
export class LineChartComponent extends ChartBase<LineChartSelectedPoint> implements OnChanges {
  public readonly series = input.required<XYChartSeries[]>();
  public readonly tooltipOrientation = input<'top' | 'bottom'>('top');
  public readonly showArea = input(false);
  public readonly showLegend = input(true);
  public readonly showValues = input(false);
  public readonly showValueOnHover = input(false);
  public readonly showExportButton = input(false);
  public readonly exportButtonTitle = input<string>('Export');
  public readonly exportFilename = input<string>('line-chart');
  public readonly hasError = input<boolean>(false);
  public readonly error = input<string>(ERROR_ALERT_MESSAGE);

  public readonly noItemsMessage = input<string>(NO_ITEMS_MESSAGE);
  public readonly tooltipPercentOfTotal = input<string>('of total');

  /** Optional label rendered below the X axis. */
  public readonly xAxisLabel = input<string>('');
  /** Optional label rendered rotated to the left of the Y axis. */
  public readonly yAxisLabel = input<string>('');

  public readonly yMin = input<number>(0);
  public readonly autoscaleYAxis = input<boolean>(false);

  public readonly valueClicked = output<XYChartValue>();

  private readonly MARGIN = { top: 20, right: 30, bottom: 30, left: 65 };

  protected readonly hasData = computed(() => this.series().some(s => s.data.length > 0));

  protected readonly total = computed(() =>
    this.series().reduce((acc, s) => acc + s.data.reduce((a, d) => a + d.value, 0), 0)
  );

  public readonly alertMessageAndType = computed<[string, string] | undefined>(() => {
    if (this.hasError()) {
      return [this.error(), ERROR_ALERT_TYPE];
    }
    if (this.loading()) {
      return undefined;
    }
    if (!this.hasData()) {
      return [this.noItemsMessage(), NO_ITEMS_ALERT_TYPE];
    }
    return undefined;
  });

  public readonly legendItems = computed<ChartLegendItem[]>(() => {
    if (!this.showLegend()) {
      return [];
    }
    return this.series().map(s => ({ label: s.label, color: s.color }));
  });

  private svg: Selection<SVGSVGElement, unknown, null, undefined>;
  private readonly hoveredValueKey = signal<string | undefined>(undefined);

  public ngOnChanges(_changes: SimpleChanges): void {
    if (!this.svg) {
      return;
    }
    requestAnimationFrame(() => this.updateChart());
  }

  public override ngAfterViewInit(): void {
    this.svg = d3select(this.chartRef().nativeElement);
    super.ngAfterViewInit();
  }

  protected updateChart(): void {
    this.svg.selectAll('*').remove();
    this.hoveredValueKey.set(undefined);

    if (this.loading()) {
      return;
    }

    if (!this.hasData()) {
      return;
    }

    const { width: containerWidth, height: containerHeight } = this.getContainerDimensions();
    const extraBottom = this.xAxisLabel() ? 16 : 0;
    const extraLeft = this.yAxisLabel() ? 16 : 0;
    const extraTop = this.showValues() ? 14 : 0;
    const effectiveLeft = this.MARGIN.left + extraLeft;
    const width = containerWidth - effectiveLeft - this.MARGIN.right;
    const height = containerHeight - (this.MARGIN.top + extraTop) - (this.MARGIN.bottom + extraBottom);

    // Collect all unique X keys while preserving the order of every series
    const xKeys = mergeXKeys(this.series());
    // Build a display-label map
    const xLabelMap = new Map<string, string>();
    this.series().forEach(s => s.data.forEach(d => xLabelMap.set(d.x, d.xLabel ?? d.x)));

    const x = d3scalePoint<string>().domain(xKeys).range([0, width]).padding(0.5);
    const maxY = d3max(this.series().flatMap(s => s.data.map(d => d.value))) ?? 0;
    const minY = this.autoscaleYAxis()
      ? (d3min(this.series().flatMap(s => s.data.map(d => d.value))) ?? 0)
      : this.yMin();
    const y = d3scaleLinear().domain([minY, maxY]).nice().range([height, 0]);

    const g = this.svg
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${effectiveLeft},${this.MARGIN.top + extraTop})`);

    drawXYAxes(g, x, y, {
      xLabelMap,
      width,
      height,
      xAxisLabel: this.xAxisLabel(),
      yAxisLabel: this.yAxisLabel(),
      effectiveLeft,
    });
    styleGridLines(g);
    this.drawSeries(g, x, y);
  }

  private drawSeries(
    g: Selection<SVGGElement, unknown, null, undefined>,
    x: ScalePoint<string>,
    y: ScaleLinear<number, number>
  ): void {
    const lineGenerator = d3line<XYChartPoint>()
      .x((d: XYChartPoint) => x(d.x) ?? 0)
      .y((d: XYChartPoint) => y(d.value))
      .curve(curveMonotoneX);

    for (const series of this.series()) {
      if (!series.data.length) {
        continue;
      }

      // Optional area fill
      if (this.showArea()) {
        g.append('path')
          .datum(series.data)
          .attr('class', `area area-${series.key}`)
          .style('fill', toChartColor(series.color))
          .attr('fill-opacity', 0.1)
          .attr('d', lineGenerator);
      }

      // Line path
      g.append('path')
        .datum(series.data)
        .attr('class', `line line-${series.key}`)
        .attr('fill', 'none')
        .style('stroke', toChartColor(series.color))
        .attr('stroke-width', 2)
        .attr('stroke-linejoin', 'round')
        .attr('stroke-linecap', 'round')
        .attr('d', lineGenerator);

      // Dots
      renderDots(
        g,
        series,
        x,
        y,
        (el, point, s) => this.openTooltip(el, point, s),
        point => this.setHoveredValueKey(this.getValueKey(series.key, point.x)),
        () => this.setHoveredValueKey(undefined)
      );

      if (this.showValues() || this.showValueOnHover()) {
        g.selectAll<SVGTextElement, XYChartPoint>(`.value-label-${series.key}`)
          .data(series.data, (d: XYChartPoint) => d.x)
          .join('text')
          .attr('class', `value-label value-label-${series.key}`)
          .attr('x', (d: XYChartPoint) => x(d.x) ?? 0)
          .attr('y', (d: XYChartPoint) => y(d.value) - 9)
          .attr('data-value-key', (d: XYChartPoint) => this.getValueKey(series.key, d.x))
          .attr('text-anchor', 'middle')
          .style('font-size', '11px')
          .style('font-weight', '600')
          .style('fill', toChartColor(series.color))
          .attr('stroke', '#fff')
          .attr('stroke-width', 3)
          .attr('paint-order', 'stroke fill')
          .style('pointer-events', 'none')
          .style('opacity', (d: XYChartPoint) =>
            this.showValues() || this.hoveredValueKey() === this.getValueKey(series.key, d.x) ? '1' : '0'
          )
          .text((d: XYChartPoint) => d3format('~s')(d.value));
      }
    }
  }

  private getValueKey(seriesKey: string, x: string): string {
    return `${seriesKey}:${x}`;
  }

  private setHoveredValueKey(key: string | undefined): void {
    if (!this.showValueOnHover()) {
      return;
    }

    this.hoveredValueKey.set(key);
    this.updateHoveredValueLabels();
  }

  private updateHoveredValueLabels(): void {
    this.svg.selectAll<SVGTextElement, XYChartPoint>('.value-label').style('opacity', (_d, index, nodes) => {
      return this.showValues() || d3select(nodes[index]).attr('data-value-key') === this.hoveredValueKey() ? '1' : '0';
    });
  }

  private openTooltip(el: SVGCircleElement, point: XYChartPoint, series: XYChartSeries): void {
    const rect = el.getBoundingClientRect();
    const container = this.chartRef().nativeElement.getBoundingClientRect();
    this.tooltipPosition.set({
      x: rect.left - container.left + rect.width / 2,
      y: (this.tooltipOrientation() === 'top' ? rect.top : rect.bottom) - container.top,
    });
    this.selectedItem.set({ ...point, seriesKey: series.key, seriesLabel: series.label, color: series.color });
  }
}
