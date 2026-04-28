/*
Treehouse Techdegree:
FSJS Project 2 - Data Pagination and Filtering
*/



/*
For assistance:
   Check out the "Project Resources" section of the Instructions tab: https://teamtreehouse.com/projects/data-pagination-and-filtering#instructions
   Reach out in your Slack community: https://treehouse-fsjs-102.slack.com/app_redirect?channel=unit-2
*/
const htmlStudentListULWrapper = document.querySelector( "ul.student-list" ); // moved to global scope to use in multiple functions
const pageButtonContainer = document.querySelector( "ul.link-list" ); // moved to global scope to use in multiple functions

let perPageChoices = `<p><label for = "per-page-options">Number of Entries to Display</label>

<select name = "perPage" id = "per-page-options">
  <option value = "3" >3</option>
  <option value = "9" selected >9</option>
  <option value = "24" >24</option>
  <option value = "${ data.length }" >All</option>
</select></p>`;
document.querySelector( "div.pagination" ).insertAdjacentHTML( "afterbegin", perPageChoices );
document.querySelector( "p" ).style.padding = ".5rem" // otherwise the label overlaps with the pagination buttons

const selectView = document.querySelector( "select" );
let perPage = selectView.value;
selectView.addEventListener( "click", ( e ) => {
   perPage = selectView.value;
   refreshCount();
} );

function refreshCount () {
   if ( searchBarID.value === "" ) {
      showPage( data, 1 ); 
      addPagination( data );
   } else {
      checkSearch();
   }
}

const searchBarHTML = `<label for="search" class="student-search">
  <span>Search by name</span>
  <input id="search" placeholder="Search by name...">
  <button type="button"><img src="img/icn-search.svg" alt="Search icon"></button>
</label>`;
const header = document.querySelector( "header.header" ); // insert search bar in header html BESIDE H2 not INSIDE H2
header.insertAdjacentHTML( "beforeend", searchBarHTML );

const searchBarID = document.querySelector( "#search" );
searchBarID.addEventListener( "keyup", checkSearch ); // check keyboard strokes for search criteria
searchBarID.nextElementSibling.addEventListener( "click", checkSearch ); // check submission from click for search criteria // nextSibling is NOT correct

function checkSearch () { //function to call in both event listeners
   const searchData = []; // initialize new search with empty data
   const searchText = searchBarID.value.toLowerCase();
   for ( i = 0; i < data.length; i++ ) {
      const firstName = data[i].name.first.toLowerCase();
      const lastName = data[i].name.last.toLowerCase();
      const fullName = firstName + " " + lastName;

      if ( fullName.includes( searchText ) ) {
         searchData.push( data[i] );
      }
   }
   if ( searchData.length > 0 ) {
      showPage( searchData, 1 );
      addPagination( searchData );
   } else {
      const notFound = "<h3>No Results Found</h3>";
      htmlStudentListULWrapper.innerHTML = notFound;
      pageButtonContainer.innerHTML = "";
   }
}

/*
Create the `showPage` function
This function will create and insert/append the elements needed to display a "page" of nine students
*/


function showPage ( list , page ) { // list = student objects and page = requested page number
   const startIndex = ( page * perPage ) - perPage;
   const endIndex = page * perPage;
   htmlStudentListULWrapper.innerHTML = ""; // clear old data - remember to use innerHTML
   for ( i = 0; i < list.length; i++ ) {
      if ( i >= startIndex && i < endIndex ) { // verifies perPage content count
         const htmlLIContent = `<li class="student-item cf">
            <div class="student-details">
               <img class="avatar" src=${list[i].picture.large} alt="Profile Picture"> 
               <h3>${list[i].name.first} ${list[i].name.last}</h3>
               <span class="email">${list[i].email}</span>
            </div>
            <div class="joined-details">
               <span class="date">${list[i].registered.date}</span>
            </div>
            </li>`; // remember to use list to correctly allow for search list AND data list
         htmlStudentListULWrapper.insertAdjacentHTML( "beforeend", htmlLIContent );
      }
   }
}

/*
Create the `addPagination` function
This function will create and insert/append the elements needed for the pagination buttons
*/

function addPagination( list ) {
   const pageButtonCount = Math.ceil( list.length / perPage ); // use .ceil to not truncate remainder
   pageButtonContainer.innerHTML = ""; // clear old data
   for ( i = 0; i < pageButtonCount; i++ ) {
      pageButton = `<li>
         <button type="button">${ i + 1 }</button>
         </li>`;
      pageButtonContainer.insertAdjacentHTML( "beforeend", pageButton );
   }
   document.querySelector( "ul.link-list button" ).className = "active"; // initialize first page as "active"for displaying
   pageButtonContainer.addEventListener( "click", ( e ) => {
      if ( e.target.tagName === "BUTTON" ) {
         document.querySelector( ".active" ).className = "";
         e.target.className = "active";
         showPage( list, e.target.innerHTML );
      }
   });
}


// Call functions
showPage( data, 1 ); // initialize page to start of student data
addPagination( data );