// NEXORA SOCIAL NETWORK

document.addEventListener("DOMContentLoaded", () => {

const feed = document.querySelector(".feed");
const createPost = document.querySelector(".create-post");
const postInput = createPost.querySelector("input");
const postButton = createPost.querySelector("button");
const searchBox = document.querySelector(".search-box");

// CREATE POSTS
postButton.addEventListener("click", () => {
    const text = postInput.value.trim();

    if (!text) {
        alert("Please write something before posting!");
        return;
    }

    const post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <div class="post-header">
            <img src="https://via.placeholder.com/40" class="profile-pic">
            <div>
                <h4>Nexora User</h4>
                <span>Just now</span>
            </div>
        </div>

        <p class="post-text"></p>

        <div class="post-actions">
            <button class="like-btn">👍 Like</button>
            <button class="comment-btn">💬 Comment</button>
            <button class="share-btn">↗️ Share</button>
        </div>

        <div class="comments"></div>
    `;

    post.querySelector(".post-text").textContent = text;

    feed.insertBefore(post, createPost.nextSibling);

    postInput.value = "";
});

// LIKE, COMMENT AND SHARE
feed.addEventListener("click", async (event) => {

    const button = event.target;

    if (button.classList.contains("like-btn")) {
        const liked = button.dataset.liked === "true";

        button.dataset.liked = String(!liked);
        button.textContent = liked ? "👍 Like" : "❤️ Liked";
    }

    if (button.classList.contains("comment-btn")) {
        const comment = prompt("Write your comment:");

        if (comment && comment.trim()) {
            const commentBox = button.closest(".post").querySelector(".comments");

            const newComment = document.createElement("p");
            newComment.textContent = "💬 " + comment.trim();

            commentBox.appendChild(newComment);
        }
    }

    if (button.classList.contains("share-btn")) {
        const postText = button.closest(".post")
            .querySelector(".post-text").textContent;

        try {
            await navigator.clipboard.writeText(postText);
            alert("Post copied! You can now share it.");
        } catch {
            alert("Sharing is not available in this browser.");
        }
    }

});

// SEARCH POSTS
searchBox.addEventListener("input", () => {
    const search = searchBox.value.toLowerCase();

    document.querySelectorAll(".post").forEach(post => {
        post.style.display = post.textContent.toLowerCase().includes(search)
            ? ""
            : "none";
    });
});

console.log("NEXORA is ready!");

});
