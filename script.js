// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function () {

    // ========== CREATE NEW POST ==========
    const postButton = document.querySelector(".create-post button");
    const postInput = document.querySelector(".create-post input");
    const feed = document.querySelector(".feed");

    postButton.addEventListener("click", function () {
        const text = postInput.value.trim();

        if (text === "") {
            alert("Please write something before posting!");
            return;
        }

        // Create a new post
        const newPost = document.createElement("div");
        newPost.classList.add("post");

        newPost.innerHTML = `
            <div class="post-header">
                <img src="https://via.placeholder.com/40" alt="You" class="profile-pic">
                <div>
                    <h4>You</h4>
                    <span>Just now</span>
                </div>
            </div>
            <p>${text}</p>
            <div class="post-actions">
                <button class="like-btn">👍 Like</button>
                <button>💬 Comment</button>
                <button>↗️ Share</button>
            </div>
        `;

        // Add the new post at the top of the feed (after the create-post box)
        const createPostBox = document.querySelector(".create-post");
        createPostBox.insertAdjacentElement("afterend", newPost);

        // Clear the input box
        postInput.value = "";

        // Add like functionality to the new post
        addLikeFunction(newPost.querySelector(".like-btn"));
    });

    // Also allow pressing Enter to post
    postInput.addEventListener("keypress", function (e) {
        if (e.key === "Enter") {
            postButton.click();
        }
    });


    // ========== LIKE BUTTON FUNCTION ==========
    function addLikeFunction(button) {
        button.addEventListener("click", function () {
            if (button.classList.contains("liked")) {
                button.classList.remove("liked");
                button.innerHTML = "👍 Like";
                button.style.color = "#65676b";
            } else {
                button.classList.add("liked");
                button.innerHTML = "💙 Liked";
                button.style.color = "#1877f2";
            }
        });
    }

    // Apply like function to the existing sample post
    const existingLikeButtons = document.querySelectorAll(".post-actions button:first-child");
    existingLikeButtons.forEach(button => {
        addLikeFunction(button);
    });

});
