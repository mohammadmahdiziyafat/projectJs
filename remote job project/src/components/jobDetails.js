import {
    jobListSearchEl,
    JobDetailsContenEl,
    getData,
    state,
} from '../../common.js'

// html  tags from search.js
 const renderJoblistSearch= jobItems => {
    // eleman html
    jobItems.slice(0 - 7).forEach(jobitem => {
        const jobItemHtml = `
      <li class="job-item">
                  <a class="job-item__link" href="${jobitem[2].id}">
                      <div class="job-item__badge">${jobitem[2].badgeLetters}</div>
                      <div class="job-item__middle">
                          <h3 class="third-heading"${jobitem[2].title}></h3>
                          <p class="job-item__company">${jobitem[2].company}</p>
                          <div class="job-item__extras">
                              <p class="job-item__extra"><i class="fa-solid fa-clock job-item__extra-icon"></i>${jobitem[2].duration}</p>
                              <p class="job-item__extra"><i class="fa-solid fa-money-bill job-item__extra-icon">${jobitem[2].salary}</i></p>
                              <p class="job-item__extra"><i class="fa-solid fa-location-dot job-item__extra-icon"></i>${jobitem[2].location}</p>
                          </div>
                      </div>
                      <div class="job-item__right">
                          <i class="fa-solid fa-bookmark job-item__bookmark-icon"></i>
                          <time class="job-item__time">${jobitem[2].daysAgo}d</time>
                      </div>
                  </a>
              </li>
      `;


        jobListSearchEl.insertAdjacentHTML('beforeend', jobItemHtml);

    })
}
// html or xml tags from joblist.js
export const renderJoblist = jobItems => {
    const detail = `
                             <img src="${jobItems[2].companyImgURL}" alt="#" class="job-details__cover-img">

                   <a class="apply-btn" href="${jobItems[2].companyURL} target="_blank">Apply <i class="fa-solid fa-square-arrow-up-right apply-btn__icon"></i></a>

                   <section class="job-info">
                       <div class="job-info__left">
                           <div class="job-info__badge">${jobItems[2].badgeLetters}</div>
                           <div class="job-info__below-badge">
                               <time class="job-info__time">${jobItems[2].daysAgo}d</time>
                               <button class="job-info__bookmark-btn">
                                   <i class="fa-solid fa-bookmark job-info__bookmark-icon"></i>
                               </button>
                           </div>
                       </div>
                       <div class="job-info__right">
                           <h2 class="second-heading">${jobItems[2].title}</h2>
                           <p class="job-info__company">${jobItems[2].company}</p>
                           <p class="job-info__description">${jobItems[2].description}</p>
                           <div class="job-info__extras">
                               <p class="job-info__extra"><i class="fa-solid fa-clock job-info__extra-icon"></i> ${jobItems[2].duration}</p>
                               <p class="job-info__extra"><i class="fa-solid fa-money-bill job-info__extra-icon"></i> ${jobItems[2].salary}</p>
                               <p class="job-info__extra"><i class="fa-solid fa-location-dot job-info__extra-icon"></i> ${jobItems[2].location}</p>
                           </div>
                       </div>
                   </section>

                   <div class="job-details__other">
                       <section class="qualifications">
                           <div class="qualifications__left">
                               <h4 class="fourth-heading">qualifications</h4>
                               <p class="qualifications__sub-text">Other qualifications may apply</p>
                           </div>
                           <ul class="qualifications__list">
                           ${jobItems[2].qualifications.map(qu => `<li class="qualifications__item">${qu}</li>`).join('')}
                            
                           </ul>
                       </section>

                       <section class="reviews">
                           <div class="reviews__left">
                               <h4 class="fourth-heading">Compny Review</h4>
                               <p class="reviews__sub-text">Resnt Things people are saying</p>
                           </div>
                           <ul class="reviews__list">
                           ${jobItems[2].reviews.map(re => `<li class="reviews__item">Only job I liked going to.>${re}</li>`).join('')}
                              
                           </ul>
                       </section>
                   </div>

                <footer class="job-details__footer">
                      <p class="job-details__footer-text">If possible, please reference that you found the job on <span class="u-bold">rmtDev</span>, we would really appreciate it!</p>
                   </footer>
                           `;

    JobDetailsContenEl.innerHTML = detail;
}

export default renderJoblistSearch