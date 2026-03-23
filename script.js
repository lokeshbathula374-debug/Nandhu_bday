const members = [
  {
    id: 1,
    name: "Nandhu's 1st bday",
    profileImage: "Nandhu1.jpg",
    bannerImage: "Banner2.jpeg",
    video: "video1.mp4",
    description: "Welcome to Nandhu's special Netflix-style page 💖",
    gallery: [
      "first.jpeg",
      "second.jpeg",
      "third.jpeg",
      "fourth.jpeg",
      "fifth.jpeg"
    ]
  },
  {
    id: 2,
    name: "Nandhu's actual bday",
    profileImage: "Nandhu2.jpeg",
    bannerImage: "Banner.jpeg",
    video: "video2.mp4",
    description: "Is this the best birthday of her life so far? Only premium members will discover the truth 👀",
    gallery: [
      "Video3.mp4",
      "video4.mp4",
      "bday.jpeg",
      "small cake.jpeg",
      "bday2.mp4",
      "temple.mp4"
    ]
  },
  {
    id: 3,
    name: "Outfit check",
    profileImage: "member2.jpeg",
    bannerImage: "Banner3.jpeg",
    video: "Balivideo.mp4",
    description: "Okay… let’s dive into some cute videos and precious memories of our Nandhuuu 💕",
    gallery: [
      "Cite.jpeg",
      "Cavery.jpeg",
      "first_time.jpeg",
      "Bali.jpeg",
      "Bali2.jpeg",
      "Bali3.jpeg"
    ]
  },
  {
    id: 4,
    name: "The actual Nandhu",
    profileImage: "last.jpeg",
    bannerImage: "L.jpeg",
    video: "original.mp4",
    description: "This is the real Nandhu only for the truly special ones. P.S. This section will change after her birthday, so make sure you watch it ❤️",
    gallery: [
      "original1.mp4",
      "original2.mp4",
      "original3.mp4",
      "original4.mp4",
      "5.mp4",
      "6.mp4"
    ]
  }
];

const profilesGrid = document.getElementById("profiles-grid");
const profileScreen = document.getElementById("profile-screen");
const homeScreen = document.getElementById("home-screen");
const heroSection = document.getElementById("hero-section");
const heroTitle = document.getElementById("hero-title");
const heroDescription = document.getElementById("hero-description");
const thumbRow = document.getElementById("thumb-row");
const switchProfile = document.getElementById("switch-profile");
const playBtn = document.getElementById("play-btn");
const videoModal = document.getElementById("video-modal");
const memberVideo = document.getElementById("member-video");
const closeVideo = document.getElementById("close-video");

let currentMember = null;

function isVideoFile(fileName) {
  return /\.(mp4|webm|ogg)$/i.test(fileName);
}

members.forEach((member) => {
  const card = document.createElement("div");
  card.className = "profile-card";
  card.innerHTML = `
    <img src="${member.profileImage}" alt="${member.name}">
    <div class="profile-name">${member.name}</div>
  `;
  card.onclick = () => openMember(member);
  profilesGrid.appendChild(card);
});

function openMember(member) {
  currentMember = member;

  profileScreen.classList.add("hidden");
  homeScreen.classList.remove("hidden");

  heroSection.style.backgroundImage = `url('${member.bannerImage}')`;
  heroTitle.textContent = member.name;
  heroDescription.textContent = member.description;

  thumbRow.innerHTML = "";

member.gallery.forEach((filePath) => {
  const card = document.createElement("div");
  card.className = "thumb-card";

  const isVideo = filePath.toLowerCase().endsWith(".mp4");

  if (isVideo) {
    const video = document.createElement("video");
    video.src = filePath;
    video.className = "thumb";
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;

    card.onclick = () => openVideo(filePath);
    card.appendChild(video);
  } else {
    const img = document.createElement("img");
    img.src = filePath;
    img.alt = member.name;
    img.className = "thumb";
    card.appendChild(img);
  }

  thumbRow.appendChild(card);
});

  if (playBtn) {
    playBtn.onclick = () => openVideo(member.video);
  }
}

function openVideo(videoPath) {
  memberVideo.src = videoPath;
  videoModal.classList.remove("hidden");
  memberVideo.play();
}

function closeVideoModal() {
  memberVideo.pause();
  memberVideo.src = "";
  videoModal.classList.add("hidden");
}

if (switchProfile) {
  switchProfile.onclick = () => {
    closeVideoModal();
    homeScreen.classList.add("hidden");
    profileScreen.classList.remove("hidden");
  };
}

if (closeVideo) {
  closeVideo.onclick = closeVideoModal;
}

if (videoModal) {
  videoModal.onclick = (e) => {
    if (e.target === videoModal) {
      closeVideoModal();
    }
  };
}