import { useJobCategoriesStore } from "../stores/jobStore";
import { useViewCategories } from "../stores/jobStore";

export const JobCategories = () => {
  const jobCategories = useJobCategoriesStore((state) => state.jobCategories);
  const showAllCategories = useViewCategories(
    (state) => state.showAllCategories,
  );
  const setShowAllCategories = useViewCategories(
    (state) => state.setShowAllCategories,
  );

  return (
    <>
      <div className="category-main-container">
        <h2>Browse Jobs By Category</h2>

        <div className="category-container">
          {jobCategories.map((category) => {
            return (
              <button className="category-card" key={category}>
                {category}
              </button>
            );
          })}
        </div>

        {!showAllCategories ? (
          <button
            onClick={() => setShowAllCategories(true)}
            className="show-all-cat"
          >
            Show all categories
          </button>
        ) : (
          <button
            onClick={() => setShowAllCategories(false)}
            className="show-less-cat"
          >
            Show less
          </button>
        )}
      </div>
    </>
  );
};
