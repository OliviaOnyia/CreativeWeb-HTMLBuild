
const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".breakdown-content");

tabButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Get the selected tab ID
        const selectedTab = button.dataset.tab;

        // Remove active class from all buttons
        tabButtons.forEach(tab => {
            tab.classList.remove("active");
        });

        // Remove active class from all content
        tabContents.forEach(content => {
            content.classList.remove("active");
        });

        // Activate selected button
        button.classList.add("active");

        // Display matching content
        document.getElementById(selectedTab).classList.add("active");

    });

});
