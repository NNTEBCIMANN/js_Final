(() => {
    const albumTitle = "Lady Gaga - Mayhem";
    const posterCount = 45;

    function getPosterNumber(value) {
        const match = /^g(\d+)$/.exec(value || "");
        const number = match ? Number(match[1]) : 0;
        return number >= 1 && number <= posterCount ? number : 1;
    }

    function posterUrl(number) {
        return `poster.html?poster=g${number}`;
    }

    document.querySelectorAll(".card").forEach((card) => {
        const image = card.querySelector("img");
        if (!image) return;

        const filename = image.getAttribute("src").split("/").pop();
        const match = /^g(\d+)\.png$/.exec(filename);
        if (!match) return;

        const number = getPosterNumber(`g${match[1]}`);
        let link = image.closest("a");
        if (!link) {
            link = document.createElement("a");
            image.parentNode.insertBefore(link, image);
            link.appendChild(image);
        }

        link.href = posterUrl(number);
        link.setAttribute("aria-label", `View ${albumTitle} poster ${number}`);
    });

    if (document.body.id !== "poster") return;

    const selectedNumber = getPosterNumber(
        new URLSearchParams(window.location.search).get("poster")
    );
    const posterImage = document.querySelector("#gg");
    const title = document.querySelector("#name h2");

    if (posterImage) {
        posterImage.src = `images/g${selectedNumber}.png`;
        posterImage.alt = `${albumTitle} poster ${selectedNumber}`;
    }

    if (title) title.textContent = albumTitle;

    const previousLink = document.querySelector("#previousPoster");
    const nextLink = document.querySelector("#nextPoster");

    if (previousLink) {
        previousLink.href = posterUrl(
            selectedNumber === 1 ? posterCount : selectedNumber - 1
        );
    }

    if (nextLink) {
        nextLink.href = posterUrl(
            selectedNumber === posterCount ? 1 : selectedNumber + 1
        );
    }

    const mobilePosters = document.querySelector("#mobPosters");
    if (mobilePosters) {
        const posterImages = document.createDocumentFragment();

        for (let number = 1; number <= posterCount; number += 1) {
            const image = document.createElement("img");
            image.src = `images/g${number}.png`;
            image.alt = `${albumTitle} poster ${number}`;
            image.dataset.posterNumber = number;
            posterImages.appendChild(image);
        }

        mobilePosters.replaceChildren(posterImages);

        requestAnimationFrame(() => {
            const activePoster = mobilePosters.querySelector(
                `[data-poster-number="${selectedNumber}"]`
            );
            if (!activePoster) return;

            const centeredScroll =
                mobilePosters.scrollLeft +
                activePoster.getBoundingClientRect().left -
                mobilePosters.getBoundingClientRect().left -
                (mobilePosters.clientWidth - activePoster.offsetWidth) / 2;
            const maxScroll =
                mobilePosters.scrollWidth - mobilePosters.clientWidth;

            mobilePosters.scrollLeft = Math.max(
                0,
                Math.min(centeredScroll, maxScroll)
            );
        });
    }
})();