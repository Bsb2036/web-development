const preview = document.querySelector("#video-preview");
const playButton = document.querySelector("#play-featured-video");

if (preview && playButton) {
    playButton.addEventListener("click", () => {
        const player = document.createElement("iframe");
        player.src = "https://www.youtube-nocookie.com/embed/oYLkIcTguR0?autoplay=1&rel=0";
        player.title = 'Leonard Nimoy "Y2K Family Survival Guide" (VHS)';
        player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
        player.referrerPolicy = "strict-origin-when-cross-origin";
        player.allowFullscreen = true;
        preview.replaceChildren(player);
    });
}
