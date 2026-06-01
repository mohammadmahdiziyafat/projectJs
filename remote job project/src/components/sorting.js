import {
sortingBtnRecentEl,
sortingBtnRelevantEl,
sortingEl
}
from '../../common.js'

const clickHandler = event => {
    const clickedButtton = event.target.closest('.sorting__button');
    if(!clickedButtton)return;
   const recent = clickedButtton.className.inclodes('--recent')? true :false;
    if(recent)
    {

    }
    else
    {

    }
}
sortingEl.addEventListener('click',clickHandler)