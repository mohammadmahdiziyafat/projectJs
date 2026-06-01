import { spinnerSearchEl,
    spinnerjobDetailsEl
 } from "../../common.js";
 const renderSpinner = wichSpinner =>{
    const spinnerEl = wichSpinner === 'search' ? spinnerSearchEl : spinnerjobDetailsEl;
    spinnerEl.classList.toggle('spinner--visible');

 }
 export default renderSpinner