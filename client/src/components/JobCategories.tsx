



type Props = {
  jobCategories: string[]
}


export const JobCategories = ({jobCategories}: Props) => {


  return (
    <>

    <div className="category-main-container">
      <h2>Browse Jobs By Category</h2>

      <div className="category-container">
        {jobCategories.map(category => {
        return <button className="category-card" key={category}>{category}</button>
        })}
      </div>

      <button className="show-all-cat">Show all categories</button>
    </div>

    </>
  )
}
