/**
 * Types for window.Ombri, the API that js/ombri.min.js and js/ombri-data.min.js put on the page.
 *
 * Ombri ships as plain scripts, not modules, so these types describe a global. In a TypeScript or
 * checked-JavaScript project, add the file once:
 *
 *   /// <reference types="ombri" />                (after npm install ombri)
 *   or list node_modules/ombri/dist/types/ombri.d.ts in tsconfig "files"
 *
 * Then `Ombri.table(host, { … })` and the rest are checked and completed by the editor. Option names and
 * shapes follow the comments at the top of each source file in src/js; where an option takes anything a
 * chart understands, it is typed loosely on purpose.
 */

export {};

declare global {
  interface Window {
    Ombri: Ombri.API;
  }
  const Ombri: Ombri.API;

  interface DocumentEventMap {
    'ombri:settings': CustomEvent<{ settings: Ombri.Settings; changed: (keyof Ombri.Settings)[]; source: 'api' | 'storage' | 'system' | 'init' }>;
    'ombri:tour': CustomEvent<{ name: string; step: number; done: boolean }>;
    'ombri:lang': CustomEvent<{ lang: string; dir: 'ltr' | 'rtl' }>;
  }

  namespace Ombri {
    /* ---------- Settings (ombri-settings.js, loaded in <head>) ---------- */
    interface Settings {
      scheme: 'slate' | 'white' | 'warm' | 'crimson' | 'dark' | 'system';
      light: 'slate' | 'white' | 'warm' | 'crimson';
      shade: 'navy' | 'deep' | 'ink' | 'charcoal' | 'graphite' | 'black' | 'tinted';
      /** Seed hue in OKLCH degrees, 0 to 359, that themes every accent. */
      seed: number;
      layout: 'vertical' | 'horizontal' | 'detached';
      sidebar: 'full' | 'rail' | 'hover';
      nav: 'solid' | 'glass';
      width: 'fluid' | 'boxed';
      header: 'static' | 'sticky';
      density: 'compact' | 'default' | 'comfortable';
      text: 'small' | 'default' | 'large';
      radius: 'sharp' | 'default' | 'round';
      cards: 'flat' | 'outlined' | 'raised';
      figures: 'mono' | 'sans';
      motion: 'system' | 'full' | 'reduced';
      dir: 'ltr' | 'rtl';
      /** Interface language: a code that i18n.languages() lists, such as "en" or "ar". */
      lang: string;
    }

    interface SettingsAPI {
      get(): Settings;
      get<K extends keyof Settings>(key: K): Settings[K];
      set<K extends keyof Settings>(key: K, value: Settings[K]): void;
      set(values: Partial<Settings>): void;
      reset(): void;
      toggleScheme(): void;
      resolved(): { scheme: Exclude<Settings['scheme'], 'system'>; motion: 'full' | 'reduced' };
      export(): string;
      import(text: string): { applied: (keyof Settings)[]; ignored: string[] };
      subscribe(fn: (settings: Settings, changed: (keyof Settings)[], source: string) => void): () => void;
      readonly fixed: Partial<Settings>;
      readonly schema: Record<keyof Settings, { values?: string[]; min?: number; max?: number; def: unknown }>;
      defaults(): Settings;
      readonly version: number;
      readonly key: string;
    }

    /* ---------- Shared script (ombri.js) ---------- */
    interface CommandItem {
      id: string;
      group: string;
      label: string;
      hint?: string;
      icon?: string;
      swatch?: string;
      keywords?: string;
      run(): void;
    }

    interface DomHelpers {
      $<E extends Element = HTMLElement>(selector: string, root?: ParentNode): E | null;
      $$<E extends Element = HTMLElement>(selector: string, root?: ParentNode): E[];
      /** Builds DOM from a template literal; every value is escaped unless it is a Node or raw(). */
      html(strings: TemplateStringsArray, ...values: unknown[]): DocumentFragment;
      svg(strings: TemplateStringsArray, ...values: unknown[]): DocumentFragment;
      raw(markup: string): object;
      render(el: Element, ...content: (Node | string)[]): void;
      icon(name: string, size?: 'xs' | 'sm' | 'md' | 'lg'): Node;
      fmt(n: number, decimals?: number): string;
      initials(name: string, max?: number): string;
      tone(i: number): string;
      esc(text: unknown): string;
      reducedMotion(): boolean;
      /** True while the sidebar or the navigation is changing the page's width */
      layoutMoving(): boolean;
      /** Call redraw when the element changes size, sharing frames with other redraws and waiting while the layout moves; returns a function that asks for the same redraw */
      onResize(element: Element, redraw: () => void): () => void;
    }

    interface Toast {
      (message: string, opts?: { undo?: () => void; ms?: number }): void;
    }

    interface DateRangeOptions {
      from?: Date;
      to?: Date;
      today?: Date;
      onChange?(range: { from: Date; to: Date; days: number; label: string }): void;
    }

    interface EmptyState {
      scene?: 'map' | 'lock' | 'plug' | 'toolbox' | 'sprout' | 'box' | 'search';
      icon?: string;
      title: string;
      text?: string;
      action?: { label: string; run(): void };
    }

    interface AutosaveOptions {
      key?: string;
      days?: number;
      status?: Element;
      note?: Element;
    }

    interface I18nAPI {
      /** The language in use. */
      lang(): string;
      /** Switch language: loads its words, writes them into the page and sets the reading direction. */
      use(lang: string): Promise<void>;
      /** One string by its key, with {name} placeholders filled from vars. Falls back to English, then to the key. */
      t(key: string, vars?: Record<string, string | number>): string;
      /** A number written with the language's separators, in the digits 0 to 9. */
      num(n: number, options?: Intl.NumberFormatOptions): string;
      /** Add or replace words for a language: a flat map of key to text. */
      add(lang: string, words: Record<string, string>): void;
      /** Write the current language's words into [data-i18n] elements inside scope. */
      apply(scope?: ParentNode): void;
      /** The languages offered, with their own names and reading direction. */
      languages(): { code: string; name: string; dir: 'ltr' | 'rtl' }[];
    }

    /* ---------- Data add-on (ombri-data.js) ---------- */
    type Redraw = () => void;
    type ChartColor = string; // a chart token such as '--ch-1'

    interface Series {
      name: string;
      values: number[];
      color?: ChartColor;
      type?: 'line' | 'area' | 'bar';
      dashed?: boolean;
      axis?: 'right';
    }

    interface XYOptions {
      labels: string[];
      series: Series[];
      stacked?: boolean;
      label?: string;
      money?: boolean;
      unit?: string;
      pct?: boolean;
      rightFormat?: (v: number) => string;
      legend?: Element | null;
      height?: number;
      toggle?: boolean;
      /** Charts with the same name show their hover at the same label together */
      sync?: string;
    }

    interface Item {
      name: string;
      value: number;
      color?: ChartColor;
    }

    interface VizAPI {
      xy(el: Element, opts: XYOptions): Redraw;
      hbar(el: Element, opts: XYOptions & { max?: number; nameWidth?: number; total?: boolean }): Redraw;
      donut(el: Element, opts: { items: Item[]; pie?: boolean; center?: { value: string; label: string }; legend?: Element; label?: string; money?: boolean; unit?: string }): Redraw;
      radialBars(el: Element, opts: { items: Item[]; center?: { value: string; label: string }; label?: string }): Redraw;
      gauge(el: Element, opts: { value: number; min?: number; max?: number; bands?: { to: number; color: ChartColor }[]; label?: string; unit?: string; decimals?: number; caption?: string }): Redraw;
      radar(el: Element, opts: { axes: string[]; series: { name: string; values: number[]; color?: ChartColor }[]; max?: number; label?: string; legend?: Element }): Redraw;
      bloom(el: Element, opts: { values: number[]; labels: string[]; now?: number; later?: string; label?: string; unit?: string; money?: boolean; decimals?: number; ticks?: number[]; slot?: string; measure?: string; onPick?(i: number): void }): Redraw;
      scatter(el: Element, opts: { series: { name: string; color?: ChartColor; points: { x: number; y: number; r?: number; label?: string }[] }[]; x?: Record<string, unknown>; y?: Record<string, unknown>; bubble?: boolean; label?: string; legend?: Element }): Redraw;
      heatmap(el: Element, opts: { rows: string[]; cols: string[]; values: number[][]; color?: ChartColor; label?: string; unit?: string; money?: boolean; colEvery?: number; scale?: Element }): Redraw;
      calendar(el: Element, opts: { start: Date; values: number[]; color?: ChartColor; label?: string; unit?: string }): Redraw;
      treemap(el: Element, opts: { items: Item[]; label?: string; money?: boolean; unit?: string }): Redraw;
      spark(el: Element, values: number[], opts?: { type?: 'line' | 'area' | 'bar'; color?: ChartColor; label?: string }): Redraw;
      inline(values: number[], opts?: { width?: number; height?: number; color?: ChartColor; label?: string }): SVGElement;
      funnel(el: Element, opts: { steps: { name: string; value: number }[]; color?: ChartColor; label?: string; unit?: string }): Redraw;
      worldmap(el: Element, opts: { items: { code: string; value: number }[]; color?: ChartColor; label?: string; money?: boolean; unit?: string; scale?: Element }): Redraw;
      candle(el: Element, opts: { labels: string[]; items: { o: number; h: number; l: number; c: number }[]; volume?: number[]; up?: ChartColor; down?: ChartColor; label?: string; money?: boolean; decimals?: number; sync?: string }): Redraw;
      boxplot(el: Element, opts: { labels: string[]; items: { min: number; q1: number; median: number; q3: number; max: number; out?: number[]; color?: ChartColor }[]; color?: ChartColor; label?: string; money?: boolean; unit?: string }): Redraw;
      range(el: Element, opts: { labels: string[]; low: number[]; high: number[]; mid?: number[]; color?: ChartColor; midColor?: ChartColor; names?: { band?: string; mid?: string }; legend?: Element; label?: string; money?: boolean; unit?: string }): Redraw;
      gantt(el: Element, opts: { rows: { name: string; start: Date; end: Date; done?: number; color?: ChartColor }[]; from: Date; to: Date; today?: Date; label?: string; nameWidth?: number }): Redraw;
      polarArea(el: Element, opts: { items: Item[]; legend?: Element; label?: string; money?: boolean; unit?: string }): Redraw;
      pinmap(el: Element, opts: { pins: { id: string; name: string; lat: number; lon: number; color?: ChartColor; size?: 1 | 2 | 3; note?: string }[]; routes?: { from: string; to: string; color?: ChartColor }[]; label?: string; zoom?: boolean; center?: [number, number]; scale?: number; onPick?(pin: { id: string; name: string }): void }): { redraw: Redraw; focus(id: string): void; zoomTo(scale: number, at?: [number, number]): void; reset(): void };
      explore(el: Element, opts: XYOptions & { file?: string; minSpan?: number }): { redraw: Redraw; range(from: number, to: number): void; reset(): void };
      /** Saves the chart drawn in el: a PNG picture (twice its size), a standalone SVG drawing or its figures as CSV */
      download(el: Element, format?: 'png' | 'svg' | 'csv', opts?: { file?: string }): Promise<boolean>;
      /** The chart's figures as rows, a header row first; null for a chart with none */
      table(el: Element): (string | number)[][] | null;
      live(
        el: Element,
        opts: XYOptions & {
          points?: number;
          every?: number;
          next?(time: Date): number[] | Promise<number[]>;
          time?(date: Date): string;
          format?(value: number, series: Series): string;
        },
      ): { redraw: Redraw; push(values: number[], label?: string): void; pause(): void; resume(): void; running(): boolean };
      PALETTE: string[];
      COUNTRIES: Record<string, unknown>;
      colorAt(i: number): string;
      short(v: number, o?: Record<string, unknown>): string;
      full(v: number, o?: Record<string, unknown>): string;
    }

    interface StatItem {
      label: string;
      value: string | number;
      change?: string;
      trend?: 'up' | 'down' | 'flat';
      good?: boolean;
      icon?: string;
      shape?: string;
      tone?: string;
      spark?: number[];
      sparkType?: 'area' | 'line' | 'bar';
      color?: ChartColor;
      note?: string;
    }

    interface Column<R = Record<string, unknown>> {
      key: string;
      label: string;
      sort?: boolean;
      align?: 'end';
      cell?(row: R): Node | string;
      sortValue?(row: R): string | number;
      hide?: 'sm' | 'md';
      toggle?: boolean;
      hidden?: boolean;
      csv?(row: R): string;
      copy?(row: R): string;
      filter?: 'text' | 'select';
      options?: string[];
      edit?: 'text' | 'number' | 'select';
      validate?(value: string): string;
      total?: 'sum' | 'avg' | 'count' | ((rows: R[]) => string);
      totalFormat?(value: number): string;
      width?: number;
    }

    interface TableState {
      q: string;
      filter: string;
      /** Column filters by column key. */
      cf: Record<string, string>;
      sorts: { key: string; dir: 'asc' | 'desc' }[];
      hidden: string[];
      order: string[];
      widths: Record<string, number>;
      density: 'compact' | 'default' | 'roomy';
      size: number;
    }

    interface TableOptions<R = Record<string, unknown>> {
      label: string;
      columns: Column<R>[];
      rows?: R[];
      rowKey?: string;
      pageSize?: number;
      pageSizes?: number[];
      search?: { placeholder?: string; keys?: string[] };
      filter?: { key: string; label: string; options: string[] };
      select?: boolean;
      actions?(row: R): { id: string; label: string; icon?: string; danger?: boolean }[];
      onAction?(id: string, row: R): void;
      empty?: { title: string; text?: string };
      columnsMenu?: boolean;
      csv?: string;
      /** An Export menu: CSV, Excel (.xlsx) and PDF of the rows in view, and Print. The value names the files. */
      export?: string | true | { file: string; title?: string; formats?: ('csv' | 'xlsx' | 'pdf' | 'print')[] };
      bulk?: { id: string; label: string; icon?: string; danger?: boolean }[];
      onBulk?(id: string, rows: R[]): void;
      expand?(row: R): Node;
      density?: boolean;
      columnFilters?: boolean;
      onEdit?(row: R, key: string, value: string): void;
      groupBy?: string;
      groupLabel?(value: string): string;
      groupOrder?: string[];
      resizable?: boolean;
      reorder?: boolean;
      rowDrag?: boolean;
      onRowMove?(rows: R[]): void;
      infinite?: true | { batch?: number; total?: number; fetch?(from: number, count: number): Promise<R[]>; delay?: number };
      tree?: true | { children?: string; open?: string[] };
      virtual?: true | { overscan?: number };
      pin?: number;
      multiSort?: boolean;
      server?(query: { page: number; size: number; sort: { key: string; dir: 'asc' | 'desc' }[]; q: string; filter: string; filters: Record<string, string>; signal: AbortSignal }): Promise<{ rows: R[]; total: number }>;
      views?: { key: string; presets?: { name: string; state: Partial<TableState> }[] };
      cells?: boolean;
    }

    interface Table<R = Record<string, unknown>> {
      setRows(rows: R[]): void;
      refresh(): void;
      reload(): void;
      picked(): R[];
      csv(): string;
      edit(rowKey: string, columnKey: string): void;
      openAll(open: boolean): void;
      state(): TableState;
      setState(state: Partial<TableState>): void;
    }

    /* ---------- The whole API ---------- */
    interface API {
      settings: SettingsAPI;
      customizer: { open(): void; close(): void; element: HTMLDialogElement };
      command: { open(query?: string): void; close(): void; register(items: CommandItem[]): void } | null;
      toast: Toast;
      i18n: I18nAPI;
      charts: Record<string, (...args: unknown[]) => unknown>;
      dateRange(host: Element, opts?: DateRangeOptions): { set(from: Date, to: Date): void };
      /** Ombri's panel for a date, time, datetime-local, month or week field (every such field gets it on its own) */
      picker: { open(input: HTMLInputElement): void; close(): void };
      /** Ombri's panel for a colour field (every such field gets it on its own) */
      colorPicker: { open(input: HTMLInputElement): void; close(): void };
      states: { loading(el: Element, ms?: number): Promise<void>; empty(el: Element, state: EmptyState): void };
      data: {
        rng(seed?: number): () => number;
        series(n: number, o?: { seed?: number; base?: number; trend?: number; noise?: number; season?: number; period?: number; min?: number; round?: number }): number[];
        pick<T>(list: T[], r: () => number): T;
        days(n: number, end?: Date): Date[];
        label(date: Date, style?: 'day' | 'weekday' | 'month'): string;
      };
      dom: DomHelpers;
      shapes: { apply(scope?: ParentNode): void; path(name: string): string; data: Record<string, unknown> };
      faces: { face(seed: string | number): SVGElement; apply(scope?: ParentNode): void };
      scenes: { scene(name: EmptyState['scene']): SVGElement; apply(scope?: ParentNode): void };
      initTips(scope?: ParentNode): void;
      lightbox(el: Element): void;
      tour(name: string): void;
      crop(el: Element): { area(): { x: number; y: number; w: number; h: number }; toBlob(type?: string): Promise<Blob>; setImage(src: string): void };
      autosave(form: HTMLFormElement, opts?: AutosaveOptions): { save(): void; clear(): void; restore(): void; discard(): void; draft(): unknown };
      enhance(scope: ParentNode): void;
      /** From js/ombri-data.min.js, on pages that load it. */
      viz: VizAPI;
      stats(host: Element, items: StatItem[]): void;
      table<R = Record<string, unknown>>(host: Element, opts: TableOptions<R>): Table<R>;
      /** For js/ombri-bs.min.js only. */
      bootstrapParts: unknown;
    }
  }
}
