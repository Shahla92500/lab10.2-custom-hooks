import { useState, useEffect, useMemo } from 'react';


function usePagination(totalItems:number, itemsPerPage:number=10, initialPage: number=1){
    const numItemsPerPage = itemsPerPage > 0 ? itemsPerPage : 10;
     const [currentPage, setCurrentPage] = useState(() =>  Math.max(initialPage, 1))
     const totalPage = useMemo(()=> {
        if (totalItems<=0) return 1; // return to page 1
        return Math.ceil(totalItems / numItemsPerPage)
     }, [totalItems , numItemsPerPage])


     //keep currentPage only if in range (between 1st and last page)
     useEffect(()=>{
        setCurrentPage((prev)=>{
            if (prev<1) return 1;
            if (prev > totalPage) return totalPage;
            return prev
        })
     },[totalPage])
      // find The starting index of items for the current page (0-based).
     const startIndex = useMemo(()=>{
        return (currentPage -1) * numItemsPerPage
     }, [currentPage, numItemsPerPage]);

     // The ending index of items for the current page (0-based).
     const endIndex = useMemo(()=>{
        if (totalItems === 0) return -1; // nothing to show
        const lastIndexOnPage = startIndex + numItemsPerPage -1;
        const lastIndexInList = totalItems -1;
        return Math.min(lastIndexOnPage, lastIndexInList);
     }, [startIndex, numItemsPerPage, totalItems]);

     // The actual number of items on the current page (useful for the last page).
     const itemsOnCurrentPage = useMemo(()=>{
        if (totalItems === 0 || endIndex < startIndex) return 0;
        return endIndex - startIndex + 1;
     }, [startIndex, endIndex, totalItems]);

    // A function to jump to a specific page number.
    function setPage(pageNumber: number) {
        setCurrentPage(() => {
        if (pageNumber < 1) return 1;
        if (pageNumber > totalPage) return totalPage;
        return pageNumber;
    });
    }
// A function to go to the next page.
function nextPage() {
    setCurrentPage((prev) => Math.min(prev+1, totalPage))
}
// A function to go to the previous page.
function prevPage() {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
}
// Boolean indicating if there is a next page.
const canNextPage = currentPage < totalPage;
// canPrevPage: Boolean indicating if there is a previous page.
const canPrevPage = currentPage>1;

return {
    currentPage,
    totalPage,
    startIndex,
    endIndex,
    itemsOnCurrentPage,
    setPage,
    nextPage,
    prevPage,
    canNextPage,
    canPrevPage,
}

}


export default usePagination