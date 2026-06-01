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