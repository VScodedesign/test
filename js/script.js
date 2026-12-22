
document.addEventListener('scroll', function () {
    if (window.scrollY >= 240){document.querySelector('nav>ul').classList.add('fixed');}
    else{
        document.querySelector('nav>ul').classList.remove('fixed');
    }
})

// 영상 팝업 열기
function openVideoPopup(element) {
    const dialog = element.nextElementSibling;
    const iframe = dialog.querySelector("iframe");

    iframe.src = iframe.dataset.src;
    dialog.showModal();
}

// 영상 팝업 닫기
function closeVideoPopup(element) {
    element.closest("dialog").close();
}

// 팝업이 닫히면 영상 재생 중지
document.querySelectorAll(".videoPopup").forEach(dialog => {
    dialog.addEventListener("close", () => {
        dialog.querySelector("iframe").src = "about:blank";
    });
});

// 기존 스크롤바 보정 기능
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