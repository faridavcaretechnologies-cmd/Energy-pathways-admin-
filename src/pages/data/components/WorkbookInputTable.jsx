import { SectionDraftContext } from './SectionDraft';
import { useContext } from 'react';
import { shortSource, tooltipSources } from '../utils/tooltipSources';
import { preferredValue, readDraft } from '../utils/sharedInputs';
import { useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const fieldSuffix = (definition) => definition.inputType === 'text' ? ''
  : definition.unit === '%' ? '%' : definition.displaySuffix || '';

function readOnlyValue(definition, form) {
  const value = form.readOnlyLabel?.(definition) || 'Calculated';
  return String(value).trim() !== '' && Number.isFinite(Number(value))
    ? `${value}${fieldSuffix(definition)}` : value;
}

function NumericInput({ definition, value, error, onChange, onBlur, inputPrefix, placeholder, readOnly }) {
  const [focused, setFocused] = useState(false);
  const isText = definition.inputType === "text";
  const displayValue = !isText && !focused && !error && value.trim() !== "" && Number.isFinite(Number(value))
    ? String(definition.preservePrecision ? Number(value) : Number(Number(value).toFixed(6))) : value;
  const id = `${inputPrefix}-${definition.key}`;
  const unavailable = readOnly && (!value.trim() || (definition.allowDash && value === "-"));
  const suffix = unavailable ? "" : fieldSuffix(definition);
  return (
    <div className="min-w-[112px]">
      <div className="relative">
      <input
        id={id} name={definition.key} type="text" inputMode={isText ? "text" : "decimal"} autoComplete="off" readOnly={readOnly}
        aria-label={`${definition.label} (${definition.unit})`} aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        value={unavailable ? "" : displayValue} placeholder={unavailable ? "No data" : placeholder ?? (definition.optional ? "Optional" : "Enter value")}
        onFocus={() => setFocused(true)}
        onBlur={() => { setFocused(false); if (!readOnly) onBlur(definition.key); }}
        onChange={(event) => { if (!readOnly) onChange(definition.key, event.target.value); }}
        className={`w-full rounded-lg border ${suffix ? 'pl-3 pr-8' : 'px-3'} py-2.5 text-sm outline-none transition focus:ring-2 ${isText ? "min-w-[240px] text-left" : "text-right tabular-nums"} ${error
          ? "border-red-300 bg-red-50 text-red-800 focus:border-red-400 focus:ring-red-100"
          : "border-gray-200 bg-white text-gray-900 hover:border-gray-300 focus:border-blue-500 focus:ring-blue-100"}`}
      />
      {suffix && <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-gray-500">{suffix}</span>}
      </div>
      {error && <p id={`${id}-error`} className="mt-1 max-w-[220px] text-xs text-red-600">{error}</p>}
    </div>
  );
}

function CalculationTooltip({ anchor, id, calculation, pinned }) {
  const tip = useRef(null);
  const content = useRef(null);
  const { hiddenRates = [], sourceLines = [] } = calculation;
  const conversion = preferredValue(calculation.value, calculation.unit, readDraft('Preferences'));
  const sources = tooltipSources(calculation);
  if (conversion) sources.push('Preferences · ' + conversion.split('≈ ').pop());
  useLayoutEffect(() => {
    const position = event => {
      if (event?.target === content.current) return;
      const box = anchor.current.getBoundingClientRect();
      const node = tip.current;
      const center = box.left + box.width / 2;
      const left = Math.max(8, Math.min(center - node.offsetWidth / 2, window.innerWidth - node.offsetWidth - 8));
      const above = box.top - 14;
      const below = window.innerHeight - box.bottom - 14;
      const padding = node.offsetHeight - content.current.offsetHeight;
      const useBelow = above < 160 && below > above && content.current.scrollHeight + padding > above;
      node.dataset.side = useBelow ? "bottom" : "top";
      content.current.style.maxHeight = Math.max(40, (useBelow ? below : above) - padding) + "px";
      node.style.left = left + "px";
      node.style.top = (useBelow ? box.bottom + 6 : box.top - node.offsetHeight - 6) + "px";
      node.style.setProperty("--arrow", Math.max(10, Math.min(center - left, node.offsetWidth - 10)) + "px");
    };
    position();
    window.addEventListener("scroll", position, true);
    window.addEventListener("resize", position);
    return () => {
      window.removeEventListener("scroll", position, true);
      window.removeEventListener("resize", position);
    };
  }, [anchor, calculation]);
  return createPortal(
    <div ref={tip} id={id} role="tooltip" onClick={event => event.stopPropagation()}
      className="group fixed z-[100] w-max max-w-[min(380px,calc(100vw-16px))] whitespace-pre-line rounded-lg bg-slate-900 px-3 py-2 text-left text-xs leading-5 text-white shadow-lg">
      <div ref={content} className="formula-scroll overflow-y-auto overscroll-contain" tabIndex={-1}
        onFocus={event => event.stopPropagation()} onBlur={event => event.stopPropagation()}
        onMouseDown={event => { if (pinned) event.preventDefault(); }}>
      {sources.map((line, index) => {
        const split = line.lastIndexOf(" = ");
        return <span key={index}>{index > 0 && "\n"}
          {sourceLines.some(source => shortSource(source) === line) && split >= 0
            ? <>{line.slice(0, split + 3)}<strong className="text-red-300">{line.slice(split + 3)}</strong></>
            : line.split(/(-?\d+(?:\.\d+)?(?:e[+-]?\d+)?(?:%| [MG]W\b))/g).map((part, i) =>
              hiddenRates.includes(part) ? <strong key={i} className="text-red-300">{part}</strong> : part)}
        </span>;
      })}
      </div>
      {/* Bridge the gap so moving from the value into the portal keeps hover active. */}
      <span className="absolute inset-x-0 top-full h-[6px] group-data-[side=bottom]:bottom-full group-data-[side=bottom]:top-auto" />
      <span className="absolute -bottom-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-slate-900 group-data-[side=bottom]:bottom-auto group-data-[side=bottom]:-top-1" style={{ left: "var(--arrow)" }} />
    </div>, document.body
  );
}

function CalculatedInput({ calculation, label, missing = false }) {
  const draft = useContext(SectionDraftContext);
  const field = draft && calculation.preset;
  const anchor = useRef(null);
  const id = useId();
  const [open, setOpen] = useState(false);
  const { value, formula } = calculation;
  const display = Number.isFinite(value) ? (calculation.displayValue ?? String(Number(value.toFixed(6)))) + (calculation.suffix || "") : calculation.unavailableLabel ?? "No data";
  return <span ref={anchor} className="block min-w-[112px] cursor-help" data-calculation={missing ? undefined : ""} data-missing={missing ? "" : undefined} tabIndex={field ? undefined : 0}
    aria-label={label} aria-describedby={open ? id : undefined}
    onMouseEnter={() => { if (!document.activeElement?.matches("[data-calculation], [data-missing]")) setOpen("hover"); }}
    onMouseLeave={() => { if (document.activeElement !== anchor.current) setOpen(false); }}
    onFocus={() => setOpen("pinned")} onBlur={() => setOpen(false)}
    onClick={() => { if (!field) anchor.current.focus(); }}
    onKeyDown={event => { if (event.key === "Escape") anchor.current.blur(); }}>
    {field ? <NumericInput definition={field} inputPrefix="section" value={field.raw} error={draft.errors[field.key]}
      onChange={(_, raw) => draft.change(field, raw)} onBlur={draft.onBlur} readOnly={false} /> : missing ? <span className="block py-2.5 text-right text-xs text-gray-500">{display}</span> : <input disabled readOnly aria-label={label} value={display}
      className="pointer-events-none w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-right text-sm tabular-nums text-gray-700" />}
    {open && formula && <CalculationTooltip anchor={anchor} id={id} calculation={calculation} pinned={open === "pinned"} />}
  </span>;
}

export default function WorkbookInputTable({ title, description, columns, rows, form, firstColumn = "", emptyLabel = "Calculated", metadataColumns = [], showUnit = true, headingOnly = false }) {
  const draft = useContext(SectionDraftContext);
  if (headingOnly) return <h3 className="text-sm font-semibold text-gray-900">{title}</h3>;
  const isChosen = value => typeof value === 'string' && /\bchosen\b/i.test(value);
  const visibleRows = rows.filter(row => !row.chosen && ![row.label, row.description, row.trajectory].some(isChosen));
  if (isChosen(title) || visibleRows.length === 0) return null;
  // Keep original indices so removing an unused year cannot shift later results.
  const supporting = draft ? visibleRows.flatMap(row => row.calculations?.flatMap(cell => cell?.supporting || []) || []) : [];
  const indices = columns.map((_, index) => index);
  const populated = indices.filter(i => visibleRows.some(row =>
    row.cells[i] || row.calculations?.[i] || row.missingCells?.[i]));
  const visibleIndices = form.readOnly && populated.length ? populated : indices;
  const renderMissing = (row, index) => {
    const label = [title, row.label, row.description !== row.label && row.description, columns[index]].filter(Boolean).join(" - ");
    return <CalculatedInput missing label={label} calculation={{
      formula: label + "\nNo value or calculation is available for this entry."
    }} />;
  };
  const visibleMetadataColumns = metadataColumns.filter((column) => !form.hiddenMetadataColumns?.includes(column.key));
  const renderInput = (definition) => form.isEditable && !form.isEditable(definition)
    ? <span className="block py-2.5 text-right text-xs text-gray-400">{readOnlyValue(definition, form)}</span>
    : <NumericInput
    definition={definition} value={form.values[definition.key] ?? ""}
    error={draft ? draft.errors[definition.key] : form.isErrorVisible(definition) ? form.errors[definition.key] : ""}
    onChange={draft ? (_, value) => draft.change(definition, value) : form.onChange} onBlur={form.onBlur} inputPrefix={form.inputPrefix || "gdp"} placeholder={form.inputPlaceholder} readOnly={!draft && form.readOnly}
  />;
  return (
    <section className="min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="border-b border-gray-100 px-4 py-4 sm:px-5">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        {description && <p className="mt-1 text-xs leading-relaxed text-gray-500">{description}</p>}
      </div>
      {supporting.length > 0 && <div className="grid gap-3 border-b border-gray-100 px-4 py-3 sm:grid-cols-2 xl:grid-cols-4">
        {supporting.map(field => (
          <label key={field.key} className="flex min-w-0 flex-col justify-between gap-1 text-xs font-medium text-gray-600">
            <span>{field.label}{field.unit && field.unit !== '%' ? ' (' + field.unit + ')' : ''}</span>
            <NumericInput definition={{ ...field, label: title + ' · ' + field.label }}
              inputPrefix="section" value={field.raw} error={draft.errors[field.key]}
              onChange={(_, raw) => draft.change(field, raw)} onBlur={draft.onBlur} readOnly={false} />
          </label>
        ))}
      </div>}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr className="bg-gray-50 text-xs text-gray-500">
              <th scope="col" className="min-w-[155px] px-4 py-3 font-medium">{firstColumn === 'Input' ? '' : firstColumn}</th>
              {visibleMetadataColumns.map((column) => <th scope="col" key={column.key} className="px-3 py-3 font-medium">{column.label}</th>)}
              {showUnit && <th scope="col" className="px-3 py-3 font-medium">Units</th>}
              {visibleIndices.map(index => <th scope="col" key={index} className="min-w-[136px] px-3 py-3 text-right font-medium">{columns[index]}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {visibleRows.map((row, rowIndex) => {
              const grouped = row.groupRows === true || /^Trajectory\s+\d+$/i.test(row.label);
              const continuation = grouped && visibleRows[rowIndex - 1]?.label === row.label;
              let span = 1;
              if (grouped && !continuation) while (visibleRows[rowIndex + span]?.label === row.label) span++;
              const total = [row.label, row.description].some(value => typeof value === 'string' && /^total$/i.test(value.trim()));
              return (
              <tr key={row.id || row.label} className="hover:bg-slate-50/50">
                {!continuation && <th scope={span > 1 ? 'rowgroup' : 'row'} rowSpan={span} className="px-4 py-3 align-middle text-sm font-medium text-gray-700">{row.label}</th>}
                {visibleMetadataColumns.map((column) => <td key={column.key} className="px-3 py-2.5 align-middle">
                  {row[column.key]?.formula ? <CalculatedInput calculation={row[column.key]} label={row[column.key].label} /> : row[column.key]?.key ? renderInput(row[column.key]) : <span className="whitespace-nowrap text-xs text-gray-600">{row[column.key]}</span>}
                </td>)}
                {showUnit && <td className="whitespace-nowrap px-3 py-3 text-xs text-gray-500">{row.unit}</td>}
                {visibleIndices.map(index => (
                  <td key={index} className="px-3 py-2.5 align-middle">
                    {row.calculations?.[index]
                      ? <CalculatedInput calculation={{ unit: row.unit, ...row.calculations[index] }} label={row.calculations[index].label || `${title} ${row.label} ${columns[index]}`} />
                      : row.missingCells?.[index]
                        ? <CalculatedInput calculation={row.missingCells[index]} label={row.missingCells[index].label} />
                        : row.cells[index] && !total ? renderInput(row.cells[index])
                        : form.readOnly ? renderMissing(row, index) : <span className="block py-2.5 text-right text-xs text-gray-400">{total ? '-' : form.emptyLabel ?? emptyLabel}</span>}
                  </td>
                ))}
              </tr>
            ); })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

