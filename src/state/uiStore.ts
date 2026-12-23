type Listener = () => void;

export interface UIState {
  muted: boolean;
  activeProjectSlug: string | null;
  commandOpen: boolean;
  headerTheme: 'dark' | 'light';
}

let state: UIState = {
  muted: true,
  activeProjectSlug: null,
  commandOpen: false,
  headerTheme: 'dark',
};

const listeners = new Set<Listener>();

function emit() {
  listeners.forEach((l) => l());
}

export const uiStore = {
  getState: (): UIState => state,
  subscribe: (listener: Listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  toggleMuted: () => {
    state = { ...state, muted: !state.muted };
    emit();
  },
  openProject: (slug: string | null) => {
    state = { ...state, activeProjectSlug: slug, commandOpen: false };
    emit();
  },
  setCommandOpen: (open: boolean) => {
    state = { ...state, commandOpen: open };
    emit();
  },
  setHeaderTheme: (theme: 'dark' | 'light') => {
    if (state.headerTheme === theme) return;
    state = { ...state, headerTheme: theme };
    emit();
  },
};
