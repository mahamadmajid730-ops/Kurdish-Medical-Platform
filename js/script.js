
// Kurdish Medical Platform
// Main JavaScript File

document.addEventListener("DOMContentLoaded", function () {

    console.log("Kurdish Medical Platform is ready!");

});
const anatomySearch = document.getElementById("anatomySearch");

if (anatomySearch) {
    anatomySearch.addEventListener("input", function () {
        let searchValue = this.value.toLowerCase().trim();
        let items = document.querySelectorAll(".anatomy-item");

        items.forEach(function (item) {let noResult = document.getElementById("noAnatomyResult");

let visibleItems = document.querySelectorAll(
    ".anatomy-item[style*='display: block']"
);

if (noResult) {
    noResult.style.display =
        visibleItems.length === 0 ? "block" : "none";
}
            let itemText = item.innerText.toLowerCase();

            if (itemText.includes(searchValue)) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }
        });
    });
}