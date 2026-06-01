const MAXCHARS = 150;
const timer = 3000;
const textArea = document.querySelector('.search-box');
const numberTextarea = document.querySelector('.absoulota');
const formEL = document.querySelector('.form_card');
const feebackEL = document.querySelector('.feedback');
const feedsEl = document.querySelector('.comments');
const submitEL = document.querySelector('.submit_btn');
const cadr = document.querySelector('.card_comment');
const textBorderEL = document.querySelector('.border');
const loaderEL = document.querySelector('.loader');
const hashtagListEL = document.querySelector('.hashtag')
// html tag for user and get API
textArea.focus();
const renderfeedbackItem = feedback => {
    const feedItem =
        `                <li class="feedback">
                            <button class="btn_feed">
                            <span class="upvote">
                                ${feedback.like}
                                </span>
                            </button>
                            <div class="badge">
                                <p class="text_badge">${feedback.badge}</p>
                            </div>
                            <div class="feedback_content">
                                <div class="f-direction">
                                    <p class="feedback_company">${feedback.company}</p>
                                    <div class="feedback_text"> <div class="span">
                                         ${feedback.textValue}   </div>
                                    </div>
                                </div>
                            </div>
                            <p class="feedback_date">
                                ${feedback.daysAgo === 0 ? 'NEW' : `${feedback.daysAgo}d`}
                            </p>
                        </li>`;
    feedsEl.insertAdjacentHTML('beforeend', feedItem);
    loaderEL.remove()
    ;
    // daysAgo.innerHTML = `${daysAgo}<span>day</span>`;
}
// start creat numberofcharacter
const handler = () => {

    const typed = textArea.value.length;

    const numtextarea = MAXCHARS - typed;

    numberTextarea.textContent = numtextarea

}
textArea.addEventListener('input', handler);
// END
// start submit componet
const submithandler = (submitBtn) => {
    submitBtn.preventDefault();
    //  
    const textValue = textArea.value;
    if (textValue.includes('#') && textValue.length > 5) {

        shovisiul('valid');

    }
    else {
        shovisiul('invalid')
        textArea.focus();
        setTimeout(() => {
            alert('not defined plase add hashtag and  add your nams ')}, 500); return
    }
    //  event listner hanledr part

    //    hashtag name
    const hashtag = textValue.split(' ').find(hash => hash.includes('#'))
    console.log(hashtag);
    //    company or name
    const company = hashtag.substring(1);
    console.log(company);
    //badge letter
    const badge = company.substring(0, 1).toUpperCase();
    console.log(badge);
    // like
    const like = 0;
    const daysAgo = 0;
    const feed = {
        like: like,
        daysAgo: daysAgo,
        company: company,
        badge: badge,
        textValue: textValue,
    }

    // document object model
    renderfeedbackItem(feed)
    // delete textarea then 

    textArea.value = '';

    numberTextarea.textContent = MAXCHARS;
    //finish definition event submithandler
}
formEL.addEventListener('submit', submithandler);

// = = = = =>refactore if or else <= = = = = 
const shovisiul = (textcheck) => {
    const className = textcheck === 'valid' ? 'form-valid' : 'form-invalid';
    textBorderEL.classList.add(className);
    setTimeout(() => {
        textBorderEL.classList.remove(className)
    }, timer);
}
// post data for show to page


// finish post to api
fetch(url, {
    method: 'POST',
    body: JSON.stringify(feed),
    headers: 'application/json',
    'Content-Type': 'application/json'
}
    .then(response => {
        if (!response.ok) {
           console.log('wrong to post ');
            return
        }
        console.log('success');

    })
    .catch(erore => console.log(erore)
    )
);

// start data GET fecth 

const url = 'https://bytegard.com/course-assets/js/1/api/feedbacks'
fetch(url)
    .then(res => {
        return res.json()
    })
    .then(data => {
        console.log(data);
        document.querySelector('.loader').remove()
        data.feedbacks.forEach(feedItems => {
        renderfeedbackItem(feedItems)
    })
        })
.catch(erore =>{
    cadr.textContent=`failed to fecth feeditem ${erore}`
})
;
// hide more text and add eventlistener for show more text
const clickhandler = event => {
    
        const clickedEL =event.target;
        const upvoteEL = clickedEL.className.includes('upvote');
        if(upvoteEL)
        {
            const upvoteBtnEL = clickedEL.closest('.btn_feed');
            upvoteBtnEL.disabled=true;
            let upvoteCountEL = upvoteBtnEL.querySelector('.upvote');
            let upvotecount =+upvoteBtnEL.textContent;
            upvoteCountEL.textContent=++upvotecount;   
        }
        else{
    }
    }
 ;
feedsEl.addEventListener('click',clickhandler);
// event hashtag
const hashtagClickHandler = event => {
    const clickedEl = event.target;

    if (clickedEl.className === 'hashtags') return;

    const companyNameFromHastag = clickedEl.textContent.substring(1).trim();

    feedsEl.childNodes.forEach(childNode => {
        if (childNode.nodeType === 3) return;

        const companyNameFromFeedbackItem = childNode.
            querySelector('.feedback__company')
            .textContent.toLowerCase().trim();

        if(companyNameFromHastag.toLowerCase().trim() !== companyNameFromFeedbackItem)
            {
                childNode.remove();
            }
    });

};
 

hashtagListEL.addEventListener('click',hashtagClickHandler)