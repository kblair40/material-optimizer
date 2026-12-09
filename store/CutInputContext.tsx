"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export interface Panel {
  // id: string;
  id: number;
  length: number;
  width: number;
  quantity: number;
  label: string;
  order?: number;
  materialId?: number;
}

export interface StockSheet {
  // id: string;
  id: number;
  length: number;
  width: number;
  quantity: number;
  label: string;
  order?: number;
  materialId?: number;
}
export type DefaultStockSheet = (Required<Pick<StockSheet, 'id' | 'order'>> & Partial<StockSheet>) | StockSheet

export interface CutOptions {
  kerf: number;
  fitOnOneSheet: boolean;
  labels: boolean;
  materials: boolean;
  // edgeBanding: boolean;
  // grainDirection: boolean;
}

export const DEFAULT_OPTIONS: CutOptions = {
  kerf: 0.13,
  fitOnOneSheet: false,
  labels: true,
  materials: false,
  // edgeBanding: false,
  // grainDirection: false,
};

export type DefaultPanel = (Required<Pick<Panel, 'id' | 'order'>> & Partial<Panel>) | Panel
const makePanel = (numPanels = 0): DefaultPanel => ({
  id: numPanels + 1,
  order: numPanels + 1,
  // length: 0,
  // width: 0,
  // quantity: 1,
  // label: "",
});
// const makePanel = (numPanels = 0): Panel => ({
//   id: numPanels + 1,
//   order: numPanels + 1,
//   length: 0,
//   width: 0,
//   quantity: 1,
//   label: "",
// });

const makeStockSheet = (numSheets = 0): DefaultStockSheet => ({
  id: numSheets + 1,
  order: numSheets + 1,
  // length: 0,
  // width: 0,
  // quantity: 1,
  // label: "",
});
// const makeStockSheet = (): StockSheet => ({
//   id: crypto.randomUUID(),
//   length: 0,
//   width: 0,
//   quantity: 1,
//   label: "",
// });

interface CutInputContextValue {
  panels: DefaultPanel[];
  stockSheets: DefaultStockSheet[];
  options: CutOptions;
  addPanel: () => void;
  // updatePanel: (id: number, updates: Partial<Omit<Panel, "id">>) => void;
  updatePanel: (id: number, updates: Partial<Omit<Panel, "id">>) => void;
  removePanel: (id: number) => void;
  addStockSheet: () => void;
  updateStockSheet: (
    id: number,
    updates: Partial<Omit<StockSheet, "id">>
  ) => void;
  removeStockSheet: (id: number) => void;
  setOption: <K extends keyof CutOptions>(key: K, value: CutOptions[K]) => void;
  reset: () => void;
}

const CutInputContext = createContext<CutInputContextValue | null>(null);

export function CutInputProvider({ children }: { children: ReactNode }) {
  // const [panels, setPanels] = useState<Panel[]>([]);
  const [panels, setPanels] = useState<DefaultPanel[]>([makePanel(), makePanel(1), makePanel(2), makePanel(3)]);
  // const [stockSheets, setStockSheets] = useState<StockSheet[]>([]);
  const [stockSheets, setStockSheets] = useState<DefaultStockSheet[]>([makeStockSheet(), makeStockSheet(1), makeStockSheet(2), makeStockSheet(3)]);
  const [options, setOptions] = useState<CutOptions>(DEFAULT_OPTIONS);

  const addPanel = useCallback(() => {
    setPanels((prev) => [...prev, makePanel(prev.length)]);
  }, []);

  const updatePanel = useCallback(
    (id: number, updates: Partial<Omit<Panel, "id">>) => {
      setPanels((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
      );
    },
    []
  );

  const removePanel = useCallback((id: number) => {
    setPanels((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addStockSheet = useCallback(() => {
    setStockSheets((prev) => [...prev, makeStockSheet()]);
  }, []);

  const updateStockSheet = useCallback(
    (id: number, updates: Partial<Omit<StockSheet, "id">>) => {
      setStockSheets((prev) =>
        prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
      );
    },
    []
  );

  const removeStockSheet = useCallback((id: number) => {
    setStockSheets((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const setOption = useCallback(
    <K extends keyof CutOptions>(key: K, value: CutOptions[K]) => {
      setOptions((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const reset = useCallback(() => {
    setPanels([]);
    setStockSheets([]);
    setOptions(DEFAULT_OPTIONS);
  }, []);

  const value = useMemo<CutInputContextValue>(
    () => ({
      panels,
      stockSheets,
      options,
      addPanel,
      updatePanel,
      removePanel,
      addStockSheet,
      updateStockSheet,
      removeStockSheet,
      setOption,
      reset,
    }),
    [
      panels,
      stockSheets,
      options,
      addPanel,
      updatePanel,
      removePanel,
      addStockSheet,
      updateStockSheet,
      removeStockSheet,
      setOption,
      reset,
    ]
  );

  return (
    <CutInputContext.Provider value={value}>
      {children}
    </CutInputContext.Provider>
  );
}

export function useCutInput() {
  const ctx = useContext(CutInputContext);
  if (!ctx) {
    throw new Error("useCutInput must be used within a CutInputProvider");
  }
  return ctx;
}
