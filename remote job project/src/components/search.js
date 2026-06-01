// import from global
import {
  jobListSearchEl,
  searchInputEl,
  searchFormEl,
  spinnerSearchEl,
  numberEl,
  JobDetailsContenEl,
  BASE_API_JSON,
  BASE_API_URL,
  getData,
  state

} from '../../common.js';
// import error component
import renderError from './Error.js'
// import spinner component
import renderSpinner from './spinner.js';
// import html or xml component

import renderJoblist from './jobDetails.js'
// event submit 
const submitHandler = async event => {
  event.preventDefault();

  jobListSearchEl.innerHTML = '';
  //get input search text
  const searchText = searchInputEl.value;

  //Validation
  const forbiddenPattern = /[0-9]/;
  const patternMatch = forbiddenPattern.test(searchText);
  if (patternMatch) {
    renderError('your search may not contain number');
    JobDetailsContenEl.innerHTML = '';
    return
  }

  searchInputEl.blur();

  renderSpinner('search')
  // fetch('data.json');
  try {
    const response = await fetch(BASE_API_JSON);

    const data = await response.json();
    if (!response.ok) {
      throw new Error('response joblist not exist')
    }

    const { jobItems } = data;

   

    renderSpinner('search');

    numberEl.textContent = jobItems.length;

    renderJoblist(jobItems);

  } catch (error) {
    console.log(error);
    renderError('not fuond ...')
    renderSpinner('search')

  }


};
searchFormEl.addEventListener('submit', submitHandler);