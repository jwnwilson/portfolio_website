interface IPager {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}

const BUTTON = "btn btn-primary border-0 disabled:opacity-40";

const Pager = ({ page, pageCount, onChange }: IPager) => {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5 text-lg">
      <button type="button" className={BUTTON} disabled={page === 0} onClick={() => onChange(page - 1)}>
        Newer posts
      </button>
      <span>
        Page {page + 1} of {pageCount}
      </span>
      <button type="button" className={BUTTON} disabled={page === pageCount - 1} onClick={() => onChange(page + 1)}>
        Older posts
      </button>
    </nav>
  );
};

export default Pager;
