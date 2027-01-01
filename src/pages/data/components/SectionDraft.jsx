import { createContext, useState } from 'react';
import { validateHydrocarbonField } from '../config/hydrocarbonDataConfig';
import useInputDraft from '../hooks/useInputDraft';

export const SectionDraftContext = createContext(null);

// A section shares one draft across its tabs. Only edited inputs are stored.
export default function SectionDraft({ sheet, children }) {
  const [fields, setFields] = useState({});
  const { form, controls } = useInputDraft(sheet, {}, Object.values(fields), sheet === 'I' ? validateHydrocarbonField : undefined);
  function change(field, value) {
    if (!fields[field.key]) setFields(previous => ({ ...previous, [field.key]: field }));
    form.onChange(field.key, value);
  }
  return <SectionDraftContext.Provider value={{ ...form, change }}>
    {children}
    {controls}
  </SectionDraftContext.Provider>;
}
