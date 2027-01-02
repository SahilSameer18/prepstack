// A sheet uses a toggle API, so conflicting writes must not overlap. After a
// failed response, read the server before allowing another toggle: it may have
// applied the write even when its acknowledgement was lost.
export const createSheetProgressSession = ({ load, toggle, onChange }) => {
  let active = true;
  let state = {
    solved: [],
    ready: false,
    loading: false,
    pending: null,
    error: "",
  };
  const publish = (patch) => {
    state = { ...state, ...patch };
    if (active) onChange(state);
  };
  return {
    async load() {
      if (!active || state.pending || state.loading) return;
      publish({ loading: true, ready: false, error: "" });
      try {
        const result = await load();
        if (!active) return;
        if (!Array.isArray(result?.data?.solvedProblems))
          throw new Error("Invalid progress");
        publish({ solved: result.data.solvedProblems, ready: true });
      } catch {
        if (active)
          publish({
            error:
              "Progress unavailable. Reload progress before changing a solved mark.",
          });
      } finally {
        if (active) publish({ loading: false });
      }
    },
    async toggle(link) {
      if (!active || !state.ready || state.pending) return;
      const previous = state.solved;
      const next = previous.includes(link)
        ? previous.filter((item) => item !== link)
        : [...previous, link];
      publish({ solved: next, pending: link, error: "" });
      try {
        const result = await toggle(link);
        if (!active) return;
        if (!Array.isArray(result?.data?.solvedProblems))
          throw new Error("Invalid progress");
        publish({ solved: result.data.solvedProblems });
      } catch {
        if (active)
          publish({
            solved: previous,
            ready: false,
            error:
              "The solved mark could not be confirmed. Your display was restored. Reload progress to check the saved result.",
          });
      } finally {
        if (active) publish({ pending: null });
      }
    },
    stop() {
      active = false;
    },
  };
};
