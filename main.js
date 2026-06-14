const lightButton = document.querySelector(".bi-toggle-off");
const darkButton = document.querySelector(".bi-toggle-on");
const modeText = document.getElementById('swap');
const body = document.body;




const savedMode = localStorage.getItem("theme");
if (savedMode === "dark") {
    body.classList.add("dark");
    darkButton.style.display = "none";
    lightButton.style.display = "block";
    modeText.textContent = "light mode";
} else {
    body.classList.remove("dark");
    darkButton.style.display = "block";
    lightButton.style.display = "none";
    modeText.textContent = "dark mode";
}


darkButton.addEventListener("click", ()=>{
    darkButton.style.display = "none";
    lightButton.style.display = "block";
    body.classList.add("dark");
    modeText.textContent = "light mode";
    localStorage.setItem("theme" , "dark");
})
lightButton.addEventListener("click", () =>{
    darkButton.style.display = "block";
    lightButton.style.display = "none";
    body.classList.remove('dark');
    modeText.textContent = "dark mode";
    localStorage.setItem('theme', "light");

});




