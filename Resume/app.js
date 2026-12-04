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