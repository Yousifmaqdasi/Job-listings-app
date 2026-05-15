import { MoveLeft, MoveRight } from "lucide-react";
import { useSearchParams } from "react-router";

const NextPrevPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get("page") || 1);

  const nextPage = () => {
    setSearchParams({ page: String(page + 1) });
  };

  const prevPage = () => {
    if (page > 1) {
      setSearchParams({ page: String(page - 1) });
    }
  };

  return (
    <>
      <div className="prev-next-page-btns">
        <button className="page-btn" onClick={prevPage}>
          <MoveLeft /> Previous page
        </button>
        <button className="page-btn" onClick={nextPage}>
          Next page <MoveRight />
        </button>
      </div>
    </>
  );
};

export default NextPrevPage;
