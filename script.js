 // Youtube Page
 
 let currentVideoId = "";

    function getThumbnail() { 
      let url = document.getElementById("videoUrl").value;
      let videoId = "";

      if (url.includes("v=")) {
        videoId = url.split("v=")[1].substring(0, 11);
      } else if (url.includes("youtu.be/")) {
        videoId = url.split("youtu.be/")[1].substring(0, 11);
      }

      if (videoId === "") {
        alert("Please enter a valid YouTube link!");
        return;
      }

      currentVideoId = videoId;
      let imgUrl = "https://img.youtube.com/vi/" + videoId + "/maxresdefault.jpg";

      document.getElementById("thumbImg").src = imgUrl;
      
      document.getElementById("result").style.display = "block";

      // remove input & search button after search
      document.getElementById("mainBox").style.display = "none";

      makeButtons(imgUrl, videoId);
    }

    function makeButtons(imgUrl, videoId) {
      let btnDiv = document.getElementById("buttons");
      btnDiv.innerHTML = "";

      let formats = ["jpg", "png", "webp"];

      let img = new Image();
      img.crossOrigin = "anonymous";
      img.src = imgUrl;

      img.onload = function() {
        let canvas = document.createElement("canvas");
        let ctx = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        formats.forEach(format => {
          let mime = format === "jpg" ? "image/jpeg" : "image/" + format;
          let link = document.createElement("a");
          link.innerText = "Download as " + format.toUpperCase();
          link.href = canvas.toDataURL(mime);
          link.download = "thumbnail-" + videoId + "." + format;
          btnDiv.appendChild(link);
        });
      };
    }

    function showVideo() {
      let previewBox = document.getElementById("previewBox");
      let buttons = document.getElementById("buttons");
      let previewBtn = document.getElementById("previewBtn");

      // replace thumbnail with video autoplay
      previewBox.innerHTML = `
        <iframe width="560" height="315" 
        src="https://www.youtube.com/embed/${currentVideoId}?autoplay=1" 
        frameborder="0" allowfullscreen></iframe>`;

      buttons.innerHTML = "";

      previewBtn.innerText = "Show Thumbnail";
      previewBtn.onclick = showThumbnail;
    }

    function showThumbnail() {
      let imgUrl = "https://img.youtube.com/vi/" + currentVideoId + "/maxresdefault.jpg";

      let previewBox = document.getElementById("previewBox");
      let buttons = document.getElementById("buttons");
      let previewBtn = document.getElementById("previewBtn");

      previewBox.innerHTML = `<img id="thumbImg" src="${imgUrl}" alt="Thumbnail">`;

      makeButtons(imgUrl, currentVideoId);

      previewBtn.innerText = "Preview Video";
      previewBtn.onclick = showVideo;
      
    }


    // Movie Page

    async function fetchMovie() {
  const movieName = document.getElementById("movieInput").value;
  const apiKey = "YOUR_YOUTUBE_API_KEY";  
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${movieName}+trailer&type=video&maxResults=1&key=${apiKey}`;

  try {
    const res = await fetch(url);
    const data = await res.json();

    if (!data.items || data.items.length === 0) {
      document.getElementById("result").innerHTML = "<p> No Movie Found </p>";
      return;
    }

    const video = data.items[0];
    const videoId = video.id.videoId;
    const title = video.snippet.title;
    const thumbnail = video.snippet.thumbnails.high.url;

    document.getElementById("result").innerHTML = `
      <h2>${title}</h2>
      <img id="thumb" src="${thumbnail}" width="400"><br>
      <button onclick="showTrailer('${videoId}')">Show Trailer</button>
    `;
  } catch (err) {
    console.error(err);
    document.getElementById("result").innerHTML = "<p>Error fetching trailer.</p>";
  }
}

function showTrailer(videoId) {
  document.getElementById("result").innerHTML = `
    <iframe width="560" height="315" 
      src="https://www.youtube.com/embed/${videoId}?autoplay=1" 
      frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
  `;
}
