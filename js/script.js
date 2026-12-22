
document.addEventListener('scroll', function () {
    if (window.scrollY >= 240){document.querySelector('nav>ul').classList.add('fixed');}
    else{
        document.querySelector('nav>ul').classList.remove('fixed');
    }
})

const videoDialog = document.querySelector("#videoPopup");
const videoFrame = videoDialog.querySelector("iframe");

function openVideoPopup() {
    videoFrame.src = videoFrame.dataset.src;
    videoDialog.showModal();
}

function closeVideoPopup() {
    videoDialog.close();
}

videoDialog.addEventListener("close", () => {
    videoFrame.src = "";
});

function updateScrollbarWidth() {
    if (document.querySelector("dialog[open]")) return;

    const width = window.innerWidth
        - document.documentElement.clientWidth;

    document.documentElement.style.setProperty(
        "--scrollbar-width", `${width}px`
    );
}

window.addEventListener("load", updateScrollbarWidth);
window.addEventListener("resize", updateScrollbarWidth);

document.addEventListener("click", updateScrollbarWidth, true);