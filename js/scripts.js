const dropdowns = document.querySelectorAll(".dropdown-nav");
dropdowns.forEach((dropdown) =>{
    dropdown.addEventListener("change",(event) =>{
        const destination = event.target.value;
        if(destination !==""){
            window.location.assign(destination);
        }
    });
});