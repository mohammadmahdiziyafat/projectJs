import {
    jobListSearchEl,
    JobDetailsContenEl,
    spinnerjobDetailsEl,
    JobdatailsEl,
    BASE_API_JSON,
    BASE_API_URL


} from '../../common.js'
import renderError from './Error.js';
// import tags from jobDetails.js
import { renderJoblist } from './jobDetails.js';



// event for control jobitem list and contrlo click item 
const clickHandler = async event => {
    event.preventDefault();
    const jobItemEl =
        event.target.closest('.job-item');
        
        
    // one line if 
    document.querySelector('.job-item--active') && document.querySelector('.job-item--active').classList.remove('job-item--active');
    jobItemEl.classList.add('job-item--active');

    JobDetailsContenEl.innerHTML = '';
    document.querySelector('.spinner--job-details')?.classList.add('spinner--visible');
    
    // get information user by ID
    const JobId = jobItemEl.children[0].getAttribute('href');
    console.log(JobId);

    // fetch jobDetails
    // fetch(`https://bytegrad.com/course-assets/js/2/api${JobId}`)
    try {
        const respone = await fetch(BASE_API_JSON);
        const data = await respone.json();
        if (!respone.ok) {
            throw new Error('response not exist');

        }
        const { jobItem } = data;
        document.querySelector('.spinner--job-details')?.classList.remove('spinner--visible');
        renderJoblist(jobItem)
    }
    catch (error) {
        console.log(error.message);
        renderError('not fuond...')
        document.querySelector('.spinner--job-details')?.classList.remove('spinner--visible');
    }



}


jobListSearchEl.addEventListener('click', clickHandler)
