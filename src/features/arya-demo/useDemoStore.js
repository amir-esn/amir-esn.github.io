import { useEffect, useMemo, useState } from 'react';
import { emptyState, getStorage, loadState, saveState, applyState, addProductToState, editProductInState } from './storage.js';

/** Product edits with validation and localStorage persistence. Generated orders never change. */
export function useDemoStore(baseProducts) {
  const storage = useMemo(getStorage, []);
  const [state, setState] = useState(() => loadState(storage, baseProducts));
  const [notice, setNotice] = useState(() => ({ invalid: 'recovered', unavailable: 'unavailable' })[state.status] ?? null);

  useEffect(() => { if (!saveState(storage, state.state) && storage) setNotice('unavailable'); }, [storage, state]);

  const products = useMemo(() => applyState(baseProducts, state.state), [baseProducts, state]);

  // Runs a pure state change; returns its validation errors and stores the new state only when there are none.
  const run = (change) => {
    const result = change(state.state);
    if (!Object.keys(result.errors).length) setState({ state: result.state, status: 'ok' });
    return result.errors;
  };

  return {
    products, notice,
    dismissNotice: () => setNotice(null),
    editProduct: (id, patch) => run((s) => editProductInState(s, id, patch)),
    addProduct: (draft) => run((s) => addProductToState(s, draft)),
    reset() { setState({ state: emptyState(), status: 'empty' }); setNotice('reset'); },
  };
}
