



type Props = {
  jobCategories: string[]
  setShowAllCategories:  React.Dispatch<React.SetStateAction<boolean>>;
  showAllCategories: boolean;
}


export const JobCategories = ({jobCategories, setShowAllCategories, showAllCategories}: Props) => {


  return (
    <>

    <div className="category-main-container">
      <h2>Browse Jobs By Category</h2>

      <div className="category-container">
        {jobCategories.map(category => {
        return <button className="category-card" key={category}>{category}</button>
        })}
      </div>

      {!showAllCategories ? (
        <button onClick={() => setShowAllCategories(true)} className="show-all-cat">Show all categories</button>
      ) : (
        <button onClick={() => setShowAllCategories(false)} className="show-less-cat">Show less</button>
      )
      }
    </div>

    </>
  )
}
