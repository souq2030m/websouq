export default function LocaleLoading() {
  return (
    <div className="boot-skeleton boot-skeleton-route" aria-busy="true" aria-live="polite">
      <div className="boot-skeleton-inner">
        <div className="boot-skel-bar boot-skel-top" />
        <div className="boot-skel-hero">
          <div className="boot-skel-col">
            <div className="boot-skel-line w-24" />
            <div className="boot-skel-line w-80" />
            <div className="boot-skel-line w-60" />
            <div className="boot-skel-btns">
              <span className="boot-skel-pill" />
              <span className="boot-skel-pill ghost" />
            </div>
          </div>
          <div className="boot-skel-card" />
        </div>
      </div>
    </div>
  );
}
