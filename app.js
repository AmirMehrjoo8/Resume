const showDetail = document.getElementById("show-portfolio");
const detail = document.getElementById("portfolio-item-detail");

showDetail.addEventListener("click", function (e) {

    if (detail.style.display === "unset") {
        detail.style.display = "none";
        if(showDetail.innerHTML == "بستن")
         showDetail.innerHTML = "مشاهده";
        else
         showDetail.innerHTML = "View";

    } else {
        detail.style.display = "unset";
        
        if(showDetail.innerHTML == "مشاهده")
         showDetail.innerHTML = "بستن";
        else
         showDetail.innerHTML = "Close";
    }
});

const menuToggle = document.getElementById('menuToggle');
const dropdownMenu = document.getElementById('dropdownMenu');

menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('open');
});

document.addEventListener('click', (e) => {
    if (!dropdownMenu.contains(e.target) && e.target !== menuToggle) {
        dropdownMenu.classList.remove('open');
    }
});


if("serviceWorker" in navigator){
    navigator.serviceWorker.register("sw.js")

    .then(function (registration){
        console.log("ثبت Service Worker موفق بود");
    })

    .catch(function(error){
        console.log("خطا در ثبت Service Worker: ", error);
    });
}else{
    console.log("مرورگر از Service Worker پشتیبانی نمیکند.");
}
