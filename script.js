let currentBtn = "all";
const btnActive = ["btn", "btn-primary"];
const btnInActive = ["btn", "btn-soft"];
// get the section
const allCardsSection = document.getElementById("all-cards-section");
const interviewSection = document.getElementById("interview-section");
const rejectedSection = document.getElementById("reject-section");
const noJobs = document.getElementById("no-jobs");

// switch button function
function switchBtn(btn) {
  // console.log(btn);
  const btns = ["all", "interview", "rejected"];
  currentBtn = btn;
  for (const b of btns) {
    const btnName = document.getElementById("btn-" + b);
    //console.log(btnName);

    if (b === btn) {
      btnName.classList.remove(...btnInActive);
      btnName.classList.add(...btnActive);
    } else {
      btnName.classList.remove(...btnActive);
      btnName.classList.add(...btnInActive);
    }
  }

  const sections = [allCardsSection, interviewSection, rejectedSection];

  for (const section of sections) {
    section.classList.add("hidden");
    noJobs.classList.add("hidden");
  }

  if (btn === "all") {
    allCardsSection.classList.remove("hidden");
    if(allCardsSection.children.length < 1){
      noJobs.classList.remove("hidden");  
    }
  } else if (btn === "interview") {
    interviewSection.classList.remove("hidden");
    if(interviewSection.children.length < 1){
      noJobs.classList.remove("hidden");  
    }
  } else {
    rejectedSection.classList.remove("hidden");
    if(rejectedSection.children.length < 1){
      noJobs.classList.remove("hidden");  
    }
  }
  updateCounts();
}
// update count get
const totalCount = document.getElementById("total-count");
const interviewCount = document.getElementById("interview-count");
const rejectedCount = document.getElementById("rejected-count");
const availableJobs = document.getElementById("available-jobs");
totalCount.innerText = allCardsSection.children.length;

//update count set
// function updateCounts() {
// //   totalCount.innerText = allCardsSection.children.length;
// //   interviewCount.innerText = interviewSection.children.length;
// //   rejectedCount.innerText = rejectedSection.children.length;
//   const counts = {
//     all:  allCardsSection.children.length,
//     interview:  interviewSection.children.length,
//     rejected:  rejectedSection.children.length,
//   };
//   totalCount.innerText = counts("all");
//   interviewCount.innerText = counts("interview");
//   rejectedCount.innerText = counts("rejected");
// }

function updateCounts() {
  const counts = {
    all: allCardsSection.children.length,
    interview: interviewSection.children.length,
    rejected: rejectedSection.children.length,
  };

  totalCount.innerText = counts.all;
  interviewCount.innerText = counts.interview;
  rejectedCount.innerText = counts.rejected;
  availableJobs.innerText = counts[currentBtn];
  if(counts[currentBtn] < 1){
    noJobs.classList.remove("hidden"); 
  }
  else{
    noJobs.classList.add("hidden"); 
  }
}

switchBtn(currentBtn);
// jobs card event delegation
document
  .getElementById("all-container")
  .addEventListener("click", function (event) {
    const clickedElement = event.target;

    const card = clickedElement.closest(".job-card");
    const statusBadge = card.querySelector(".status-badge");
     //interview
    if (clickedElement.classList.contains("mark-interview")) {
      interviewSection.appendChild(card);
      statusBadge.innerText = ("Interviewed");
      //updateCounts();
    }
    //rejected
    if (clickedElement.classList.contains("mark-rejected")) {
      rejectedSection.appendChild(card);
      statusBadge.innerText = ("Rejected");
     // updateCounts();
    }
    //delete
    if (clickedElement.classList.contains("delete")) {
      card.remove();
      //updateCounts();
    }
    updateCounts();
  });
