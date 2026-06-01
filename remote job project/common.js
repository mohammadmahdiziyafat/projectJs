// constants
export const BASE_API_URL = 'https://bytegrad.com/course-assets/js/2/api'
export const BASE_API_JSON  = './public/data.json'
export const DEFAULT_DISPLAY_TIME = 4000;

export const bookmarkEl = document.querySelector('.bookmarks-btn');
export const errorEl = document.querySelector('.error');
export const errorTextEl = document.querySelector('.error__text');
export const JobdatailsEl = document.querySelector('.job-details');
export const JobDetailsContenEl = document.querySelector('.job-details__content');
export const jobListSearchEl = document.querySelector('.job-list--search');
export const numberEl = document.querySelector('.count__number');
export const paginationEl = document.querySelector('.pagination');
export const paginationBtnNextEl = document.querySelector('.pagination__button--next');
export const paginationBtnBackEl = document.querySelector('.pagination__button--back');
export const paginationNumberNextEl = document.querySelector('.pagination__number--next');
export const paginationNumberBackEl = document.querySelector('.pagination__number--back');
export const searchFormEl = document.querySelector('.search');
export const searchInputEl = document.querySelector('.search__input');
export const sortingEl = document.querySelector('.sorting');
export const sortingBtnRelevantEl = document.querySelector('.sorting__button--relavent');
export const sortingBtnRecentEl = document.querySelector('.sorting__button--recent');
export const spinnerSearchEl = document.querySelector('.spinner--search');
export const spinnerjobDetailsEl = document.querySelector('.spinner--job-datails');

// helper / utility
export const getData = async url => {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    
  if(!response.ok)
  {
    throw new Error (Error.lineError)
  }
}
// STATE
export const state = {
  searchJobItems : [],
}


