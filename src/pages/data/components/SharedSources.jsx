import { useMemo } from 'react';
import { SharedContext } from '../hooks/useSheetInputs';
import useSheetInputs from '../hooks/useSheetInputs';
import { dataSheetConfig, DATA_SHEET, dataCells } from '../config/dataSheetConfig';
import { reader, WIND, windFields } from '../utils/dataSheetProjections';
import { readDraft, settingsValues, inputFields, sharedValues } from '../utils/sharedInputs';
import SheetLoadingCard from './SheetLoadingCard';

const globalFields = inputFields('Global assumptions');
const constantFields = inputFields('Constants');

function Sources({ sheet, children }) {
  const data = useSheetInputs(DATA_SHEET, dataSheetConfig.fields);
  const needsGlobal = ['IV','V','VI'].includes(sheet);
  const needsConstants = ['I','V'].includes(sheet);
  const global = useSheetInputs(needsGlobal ? 'Global assumptions' : null, globalFields);
  const constants = useSheetInputs(needsConstants ? 'Constants' : null, constantFields);
  const wind = useSheetInputs(sheet === 'IV' ? WIND : null, windFields);
  const linked = useMemo(() => {
    const read = reader({ ...data.values, ...readDraft(DATA_SHEET) }, wind.values);
    const references = {};
    for (const ref of Object.keys(dataCells)) {
      const value = read(ref);
      if (Number.isFinite(value)) references[ref] = value;
    }
    return sharedValues(
      needsGlobal && settingsValues('Global assumptions', global.values, readDraft('Global assumptions')),
      needsConstants && settingsValues('Constants', constants.values, readDraft('Constants')),
      references);
  }, [data.values, global.values, constants.values, wind.values, needsGlobal, needsConstants]);
  const sources = [data, global, constants, wind];
  if (sources.some(source => !source.values && !source.error)) return <SheetLoadingCard sheet={sheet} />;
  return <SharedContext.Provider value={linked}>
    {sources.filter(source => source.error).map(source => <p role="alert" key={source.error} className="mb-3 rounded-lg bg-amber-50 p-3 text-sm">
      {source.error} Using saved drafts and model defaults. <button onClick={source.retry} className="underline">Retry</button>
    </p>)}
    {children}
  </SharedContext.Provider>;
}

export default function SharedSources({ sheet, children }) {
  return ['I','II','III','IV','V','VI','VII'].includes(sheet) ? <Sources key={sheet} sheet={sheet}>{children}</Sources> : null;
}
