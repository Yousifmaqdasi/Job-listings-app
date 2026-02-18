


import { MoveLeft, MoveRight } from "lucide-react";


type PageProps = {
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
}

const NextPrevPage = ({setCurrentPage}: PageProps) => {
  
  const handleNextPageClick = () => {
  setCurrentPage(prev => prev + 1)
}

const handlePreviousPageClick = () => {
  setCurrentPage(prev => (prev === 1 ? 1 : prev - 1))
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