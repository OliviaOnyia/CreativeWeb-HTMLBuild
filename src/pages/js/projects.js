// UE PROJECTS
const projects = {
    ueProjects: [
        "underground1.html",
        "awaken.html"
    ]

    //add another project group here, eg conceptProjects
 
}; 

//---------
// get current page
//---------
const currentpage =
    window.location.pathname.split("/").pop();

//------
// get project group
//------
const projectGroup =
    document.body.dataset.projectGroup;

// get that specific array
const projectList =
    projects[projectGroup] || [];

//--------
// find current project
//-------
const currentIndex =
    projectList.indexOf(currentpage);

//buttons
const previousButton =
    document.getElementById("previous-project");

const nextButton =
    document.getElementById("next-project");

//----------
// previous button
//-------
if (currentIndex > 0) {
    previousButton.href =
        projectList[currentIndex -1];
} 
else {
    previousButton.style.opacity = ".3";

    previousButton.style.pointerEvents ="none";
}

//----------
//next button 
//-------
if (currentIndex < projectList.length -1){

    nextButton.href =
        projectList[currentIndex + 1];
}
else {
    nextButton.style.opacity =".3";
    nextButton.style.pointerEvents = "none";
}