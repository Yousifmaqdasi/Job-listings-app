


import { MoveLeft, MoveRight } from "lucide-react";
import { usePageStore } from "../stores/pageStore";


const NextPrevPage = () => {

  const setCurrentPage = usePageStore(state => state.setCurrentPage)
  const currentPage = usePageStore(state => state.currentPage)
  
  const handleNextPageClick = () => {
    setCurrentPage(currentPage + 1)
  }
  
  const handlePreviousPageClick = () => {
    setCurrentPage(currentPage === 1 ? 1 : currentPage - 1)
  }
  
  
  return (
    <>
      <div className="prev-next-page-btns">
          <button className="page-btn" onClick={handlePreviousPageClick}><MoveLeft/> Previous page</button>
          <button className="page-btn" onClick={handleNextPageClick}>Next page <MoveRight/></button>
      </div>
    </>
  )
}

export default NextPrevPage