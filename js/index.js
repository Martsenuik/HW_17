const API_KEY = "52670368-4ce285195e71e896455d9667d";
const API_URL = "https://pixabay.com/service/about/api/";

const gallery = document.getElementById("gallery");
const loadMoreButton = document.getElementById("load-more");


let currentPage = 1;
const imagesPerPage = 10


async function fetchImages(page) {
    const response = await fetch(`https://pixabay.com/api/?key=${API_KEY}&q=flowers&image_type=photo&page=${page}&per_page=${imagesPerPage}`);
    const data = await response.json();
    return data.hits;
}




function displayImages(images) {
    images.forEach(element => {
        const img = document.createElement("img");
        img.src = element.webformatURL;
        img.alt = element.tags;
        gallery.appendChild(img);
    });
}



(async () => {
    const images = await fetchImages(currentPage);
    displayImages(images);
})();



loadMoreButton.addEventListener("click", async () => { 
    currentPage++;
    const images = await fetchImages(currentPage);
    displayImages(images);
});






















