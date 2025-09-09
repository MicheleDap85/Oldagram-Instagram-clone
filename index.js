const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]

let pubblicare =""
let pubblicareEl = document.getElementById("pubblicare-el")
let i=0
function pubblica(){
    for (i=0; i<posts.length; i++){
        pubblicare += `<div class="post">
        
            <div class="publisher">
                <img src="${posts[i].avatar}" alt="Photo of the author" class="img-publisher">
                <div>
                    <div><span id="publisher">${posts[i].name}</span></div>
                    <span>${posts[i].location}</span>
                </div>
            </div>

        
            <div>
                <img src="${posts[i].post}" alt="Post di ${posts[i].name}" class="photo-post">
            </div>
        </div>

       
         <div class="interaction">
            <img src="/images/icon-heart.png" alt="Like" class="opacity">
            <img src="/images/icon-comment.png" alt="Comment" class="opacity">
            <img src="/images/icon-dm.png" alt="Messages" class="opacity">
         </div>

         

         <div class="like">
            ${posts[i].likes} likes
         </div>

          <div class="comment">
            <span>${posts[i].username}</span> ${posts[i].comment}
          </div>`
    }
    pubblicareEl.innerHTML = pubblicare
}

pubblica()
