const scheduleTimes = [
  "10:00 AM - 11:00 AM",
  "11:10 AM - 12:10 PM",
  "1:10 PM - 2:10 PM",
  "2:20 PM - 3:20 PM",
  "3:30 PM - 4:30 PM",
  "4:40 PM - 5:40 PM",
];

const lunchBreak = {
  time: "12:10 PM - 1:10 PM",
  title: "Lunch Break",
};

function renderSchedule(talks) {
  const scheduleElement = document.getElementById("schedule");
  scheduleElement.innerHTML = "";
  let talkIndex = 0;

  for (let i = 0; i < 7; i++) {
    const li = document.createElement("li");
    li.classList.add("talk");

    if (i === 2) {
      li.innerHTML = `
        <p class="time">${lunchBreak.time}</p>
        <h2>${lunchBreak.title}</h2>
      `;
    } else {
        if(talkIndex < talks.length){
            const talk = talks[talkIndex];
            li.innerHTML = `
                <p class="time">${scheduleTimes[talkIndex]}</p>
                <h2>${talk.title}</h2>
                <p class="speakers">${talk.speakers.join(", ")}</p>
                <p>${talk.description}</p>
                <div class="categories">
                ${talk.categories
                    .map((cat) => `<span class="category">${cat}</span>`)
                    .join("")}
                </div>
            `;
            talkIndex++;
        }
    }
    scheduleElement.appendChild(li);
  }
}


function filterTalks() {
    const searchTerm = document.getElementById("search").value.toLowerCase();
    const filteredTalks = talksData.filter(talk => {
        return talk.categories.some(category => category.toLowerCase().includes(searchTerm));
    });
    renderSchedule(filteredTalks);
}

document.getElementById("search").addEventListener("input", filterTalks);

renderSchedule(talksData);
