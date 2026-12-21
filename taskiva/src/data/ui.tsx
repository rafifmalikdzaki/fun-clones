import { createContext, createSignal, useContext, type ParentProps } from "solid-js";

type Ui = {
  taskOpen: () => boolean;
  inviteOpen: () => boolean;
  meetOpen: () => boolean;
  setTaskOpen: (open: boolean) => void;
  setInviteOpen: (open: boolean) => void;
  setMeetOpen: (open: boolean) => void;
};

const UiContext = createContext<Ui>();

export function UiProvider(props: ParentProps) {
  const [taskOpen, setTaskOpen] = createSignal(false);
  const [inviteOpen, setInviteOpen] = createSignal(false);
  const [meetOpen, setMeetOpen] = createSignal(false);
  return (
    <UiContext
      value={{
        taskOpen,
        inviteOpen,
        meetOpen,
        setTaskOpen,
        setInviteOpen,
        setMeetOpen,
      }}
    >
      {props.children}
    </UiContext>
  );
}

export function useUi(): Ui {
  return useContext(UiContext);
}
