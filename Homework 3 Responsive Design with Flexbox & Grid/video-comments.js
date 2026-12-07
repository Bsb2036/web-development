const storageKey = "portfolio-video-comments-v1";
const form = document.querySelector("#video-comment-form");
const nameInput = document.querySelector("#comment-name");
const commentInput = document.querySelector("#comment-text");
const commentList = document.querySelector("#video-comments-list");
const emptyMessage = document.querySelector("#comments-empty");
const statusMessage = document.querySelector("#comment-form-status");
const ratingInputs = [...document.querySelectorAll('input[name="rating"]')];
const submitButton = form?.querySelector('button[type="submit"]');

if (
    !form ||
    !nameInput ||
    !commentInput ||
    !commentList ||
    !emptyMessage ||
    !statusMessage ||
    ratingInputs.length !== 5 ||
    !submitButton
) {
    throw new Error("The video comments section is missing required HTML elements.");
}

let comments = [];

try {
    const savedComments = localStorage.getItem(storageKey);
    if (savedComments !== null) {
        const parsedComments = JSON.parse(savedComments);
        if (
            !Array.isArray(parsedComments) ||
            parsedComments.some(
                (comment) =>
                    typeof comment !== "object" ||
                    comment === null ||
                    typeof comment.name !== "string" ||
                    !Number.isInteger(comment.rating) ||
                    comment.rating < 1 ||
                    comment.rating > 5 ||
                    typeof comment.text !== "string" ||
                    typeof comment.createdAt !== "string" ||
                    Number.isNaN(Date.parse(comment.createdAt)),
            )
        ) {
            throw new Error("Saved comments have an unexpected format.");
        }
        comments = parsedComments;
    }
} catch (error) {
    submitButton.disabled = true;
    statusMessage.textContent = `Saved comments couldn't be loaded: ${error.message}`;
}

ratingInputs.forEach((input) => {
    input.addEventListener("change", updateRatingAppearance);
});

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const ratingInput = ratingInputs.find((input) => input.checked);
    const rating = Number(ratingInput?.value);
    const text = commentInput.value.trim();

    if (!text) {
        statusMessage.textContent = "Enter a comment before posting.";
        commentInput.focus();
        return;
    }

    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        statusMessage.textContent = "Choose a rating from one to five teapots.";
        ratingInputs[0].focus();
        return;
    }

    const newComment = {
        name: nameInput.value.trim() || "Anonymous",
        rating,
        text,
        createdAt: new Date().toISOString(),
    };
    const updatedComments = [newComment, ...comments];

    try {
        localStorage.setItem(storageKey, JSON.stringify(updatedComments));
    } catch (error) {
        statusMessage.textContent = `Your comment couldn't be saved on this device: ${error.message}`;
        return;
    }

    comments = updatedComments;
    renderComments();
    form.reset();
    updateRatingAppearance();
    statusMessage.textContent = "Your comment has been saved on this device.";
});

function updateRatingAppearance() {
    const selectedRating = Number(ratingInputs.find((input) => input.checked)?.value || 0);

    ratingInputs.forEach((input, index) => {
        input.parentElement.classList.toggle("is-selected", index < selectedRating);
    });
}

function renderComments() {
    commentList.replaceChildren();
    emptyMessage.hidden = comments.length > 0;

    comments.forEach((comment) => {
        const item = document.createElement("li");
        const article = document.createElement("article");
        const header = document.createElement("div");
        const name = document.createElement("span");
        const date = document.createElement("time");
        const rating = document.createElement("p");
        const text = document.createElement("p");
        const icons = document.createElement("span");

        article.className = "video-comment";
        header.className = "video-comment-header";
        name.className = "video-comment-name";
        date.className = "video-comment-date";
        rating.className = "video-comment-rating";
        text.className = "video-comment-text";
        icons.setAttribute("aria-hidden", "true");
        icons.textContent = "🫖".repeat(comment.rating);

        name.textContent = comment.name;
        date.dateTime = comment.createdAt;
        date.textContent = new Intl.DateTimeFormat(undefined, {
            dateStyle: "medium",
            timeStyle: "short",
        }).format(new Date(comment.createdAt));
        rating.append(icons, ` ${comment.rating} out of 5 teapots`);
        text.textContent = comment.text;
        header.append(name, date);
        article.append(header, rating, text);
        item.append(article);
        commentList.append(item);
    });
}

renderComments();
updateRatingAppearance();
