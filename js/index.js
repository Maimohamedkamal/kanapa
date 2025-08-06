var btns = document.querySelectorAll("button");
console.log(btns);
var cost;
var cartona = "";
for (var i = 0; i < btns.length; i++) {
  btns[i].addEventListener("click", function () {
    document.getElementById("cartlist").classList.remove("d-none");

    cartona += `
<div class="col-md-3">
            <img src=${imgsrc} alt="" class="w-100 h-50"value="${cost}" >
             <p>cost: ${cost}Eg</p>
           
        </div>
         `;
    document.getElementById("demo").innerHTML = cartona;
  });
}

var bgimg = document.getElementById("imgcontain");
var kanapa = document.querySelectorAll("img");
var imgsrc;
var cost;
console.log(kanapa);
for (var i = 0; i < kanapa.length; i++) {
  kanapa[i].addEventListener("click", function (e) {
    console.log(e.target.getAttribute("src"));
    imgsrc = e.target.getAttribute("src");
    cost = e.target.getAttribute("value");
    console.log("cost", cost);

    bgimg.classList.remove("d-none");
    bgimg.style.backgroundImage = `url(${imgsrc})`;
  });
}

var heart = document.querySelectorAll(".heart");
for (var i = 0; i < heart.length; i++) {
  heart[i].addEventListener("click", function (e) {
    e.target.style.color = "red";
  });
}

var star = document.querySelectorAll("#stars i");
for (var i = 0; i < star.length; i++) {
  star[i].addEventListener("click", function (e) {
    e.target.style.color = "gold";
  });
}

document.getElementById("closeicon").addEventListener("click", function () {
  bgimg.classList.add("d-none");
});
document.getElementById("closelist").addEventListener("click", function () {
  document.getElementById("cartlist").classList.add("d-none");
});


