import { programmeOf } from "../domain/programme";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { Actor, Command, Workspace } from "../domain/model";
import { seedWorkspace, withProgrammeExample } from "../domain/model";
import { transition } from "../domain/transition";
import { previewActorIndex } from "../domain/preview";

const STORAGE_KEY = "diofteso.portal.preview.v1";
export const demoActors: Actor[] = [
  { id: "canh", name: "Đức Cảnh", initials: "ĐC", role: "applicant" },
  { id: "canh", name: "Đức Cảnh", initials: "ĐC", role: "reviewer" },
  { id: "minh", name: "Hoàng Minh", initials: "HM", role: "reviewer" },
  { id: "canh", name: "Đức Cảnh", initials: "ĐC", role: "admin" },
  { id: "linh", name: "Linh Nguyễn", initials: "LN", role: "reviewer" },
];
function load(): Workspace {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (
      saved?.schema === 1 &&
      Array.isArray(saved.cases) &&
      Array.isArray(saved.records)
    )
      return withProgrammeExample({
        ...seedWorkspace(),
        ...saved,
        profiles: { ...seedWorkspace().profiles, ...saved.profiles },
      });
  } catch {
    /* An unavailable browser store falls back to in-memory demo data. */
  }
  return seedWorkspace();
}
type Context = {
  state: Workspace;
  actor: Actor;
  actorIndex: number;
  setActorIndex: (index: number) => void;
  signedIn: boolean;
  signIn: () => void;
  signOut: () => void;
  run: (command: Command) => boolean;
  toast: string;
  notify: (message: string) => void;
  reset: () => void;
};
const WorkspaceContext = createContext<Context | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(load);
  const [actorIndex, changeActorIndex] = useState(() => {
    try {
      return previewActorIndex(
        sessionStorage.getItem("diofteso.preview.actor"),
      );
    } catch {
      return 0;
    }
  });
  const setActorIndex = useCallback((index: number) => {
    if (!Number.isInteger(index) || !demoActors[index]) return;
    changeActorIndex(index);
    try {
      sessionStorage.setItem("diofteso.preview.actor", String(index));
    } catch {
      /* In-memory role switching remains available. */
    }
  }, []);
  const [signedIn, setSignedIn] = useState(() => {
    try {
      return (
        sessionStorage.getItem("diofteso.preview.session") !== "signed-out"
      );
    } catch {
      return true;
    }
  });
  const signIn = () => {
    setSignedIn(true);
    try {
      sessionStorage.setItem("diofteso.preview.session", "active");
    } catch {}
  };
  const signOut = () => {
    setSignedIn(false);
    setActorIndex(0);
    try {
      sessionStorage.setItem("diofteso.preview.session", "signed-out");
    } catch {}
  };
  const [toast, setToast] = useState("");
  const snapshot = useRef(state);
  snapshot.current = state;
  const demoActor = demoActors[actorIndex];
  const profile = state.profiles[demoActor.id];
  const actor = {
    ...demoActor,
    role:
      demoActor.role === "reviewer" &&
      !programmeOf(state).members[demoActor.id]?.active
        ? ("applicant" as const)
        : demoActor.role,
    reviewLevel:
      programmeOf(state).members[demoActor.id]?.level || ("reviewer" as const),
    name: profile?.name || demoActor.name,
    initials: (profile?.name || demoActor.name)
      .split(" ")
      .slice(-2)
      .map((word) => word[0])
      .join(""),
  };
  const notify = useCallback((message: string) => setToast(message), []);
  const run = useCallback(
    (command: Command) => {
      const result = transition(snapshot.current, command, actor);
      if (result.ok) {
        snapshot.current = result.state;
        setState(result.state);
      }
      if (result.notice) setToast(result.notice);
      return result.ok;
    },
    [actor.id, actor.name, actor.initials, actor.role],
  );
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* The preview remains usable without persistence. */
    }
  }, [state]);
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);
  const reset = () => {
    const seed = seedWorkspace();
    snapshot.current = seed;
    setState(seed);
    setActorIndex(0);
    notify("Đã khôi phục dữ liệu mẫu.");
  };
  return (
    <WorkspaceContext.Provider
      value={{
        state,
        actor,
        actorIndex,
        setActorIndex,
        signedIn,
        signIn,
        signOut,
        run,
        toast,
        notify,
        reset,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}
export function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) throw new Error("WorkspaceProvider is missing");
  return value;
}
