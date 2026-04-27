/*
Treehouse Techdegree:
FSJS Project 2 - Data Pagination and Filtering
*/



/*
For assistance:
   Check out the "Project Resources" section of the Instructions tab: https://teamtreehouse.com/projects/data-pagination-and-filtering#instructions
   Reach out in your Slack community: https://treehouse-fsjs-102.slack.com/app_redirect?channel=unit-2
*/



/*
Create the `showPage` function
This function will create and insert/append the elements needed to display a "page" of nine students
*/
let perPage = 9; //initialize to 9 but can possibly add user selection?

function showPage ( list , page ) { // list = student objects and page = requested page number
   const startIndex = ( page * perPage ) - perPage;
   const endIndex = page * perPage;
   let htmlStudentListULWrapper = document.querySelector('ul.student-list');
   htmlStudentListULWrapper.innerHTML = ""; // clear old data - remember to use innerHTML
   for ( i = 0; i < list.length; i++ ) {
      if ( i >= startIndex && i < endIndex ) { // verifies perPage content count
         const htmlLIContent = `<li class="student-item cf">
            <div class="student-details">
               <img class="avatar" src=${data[i].picture.large} alt="Profile Picture">
               <h3>${data[i].name.first} ${data[i].name.last}</h3>
               <span class="email">${data[i].email}</span>
            </div>
            <div class="joined-details">
               <span class="date">${data[i].registered.date}</span>
            </div>
            </li>`;
         htmlStudentListULWrapper.insertAdjacentHTML( 'beforeend', htmlLIContent );
      }
   }
}

/*
Create the `addPagination` function
This function will create and insert/append the elements needed for the pagination buttons
*/

function addPagination( list ) {
   const pageButtonCount = Math.ceil( list.length / 9 ); // use .ceil to not truncate remainder
   let pageButtonContainer = document.querySelector( 'ul.link-list' );
   pageButtonContainer.innerHTML = ""; // clear old data
   for ( i = 0; i < pageButtonCount; i++ ) {
      pageButton = `<li>
         <button type="button">${i + 1}</button>
         </li>`;
      pageButtonContainer.insertAdjacentHTML( 'beforeend', pageButton );
   }
   document.querySelector( 'ul.link-list button' ).className = 'active'; // initialize first page as 'active' for displaying
   pageButtonContainer.addEventListener( "click", (e) => {
      if ( e.target.tagName === 'BUTTON' ) {
         document.querySelector( '.active' ).className = "";
         e.target.className = "active";
         showPage( list, e.target.innerHTML );
      }
   });
}


// Call functions
showPage( data, 1 ); // initialize page to start of student data
addPagination( data );