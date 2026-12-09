import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useWorkspace } from "./workspace";
import {
  createConsentReceipt,
  hasCurrentConsent,
  type ConsentReceipt,
  type PolicyDocument,
} from "../domain/consent";

const STORAGE_KEY = "diofteso.policy-consent.preview.v1";
type Receipts = Record<string, ConsentReceipt>;
function loadReceipts(): Receipts {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "{}",
    );
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value).filter(([id, receipt]) =>
        hasCurrentConsent(receipt, id),
      ),
    );
  } catch {
    return {};
  }
}
type ConsentContext = {
  accepted: boolean;
  beginRegistration: () => void;
  accept: (
    reviewed: PolicyDocument[],
    agreed: boolean,
    language: string,
  ) => boolean;
};
const Context = createContext<ConsentContext | null>(null);
export function ConsentProvider({ children }: { children: ReactNode }) {
  const { actor } = useWorkspace();
  const [receipts, setReceipts] = useState<Receipts>(loadReceipts);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(receipts));
    } catch {
      /* Keep the receipt in memory when storage is unavailable. */
    }
  }, [receipts]);
  const beginRegistration = () =>
    setReceipts((previous) => {
      const next = { ...previous };
      delete next[actor.id];
      return next;
    });
  const accept = (
    reviewed: PolicyDocument[],
    agreed: boolean,
    language: string,
  ) => {
    const receipt = createConsentReceipt(actor.id, reviewed, agreed, language);
    if (!receipt) return false;
    setReceipts((previous) => ({ ...previous, [actor.id]: receipt }));
    return true;
  };
  return (
    <Context.Provider
      value={{
        accepted: hasCurrentConsent(receipts[actor.id], actor.id),
        beginRegistration,
        accept,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useConsent() {
  const context = useContext(Context);
  if (!context) throw new Error("ConsentProvider is missing");
  return context;
}
