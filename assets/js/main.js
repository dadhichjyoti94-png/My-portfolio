// -----------------------------------menubar-----------------------------------------------//

let menutoggle = document.getElementsByClassName('menubar')[0];

console.log(menutoggle)

menutoggle.addEventListener('click', () => {

  document.getElementsByClassName('menuslide')[0].classList.toggle('active');

})

let corss = document.getElementById('removemenubar')

corss.addEventListener('click', () => {

  document.getElementsByClassName('menuslide')[0].classList.remove('active');

})


// ---------------------------------------------live time-------------------------------//
let times = () => {
  let time = new Date();

  let hours = time.getHours() > 12 ? time.getHours() - 12 : time.getHours();

  let minutes = time.getMinutes() < 10 ? "0" + time.getMinutes() : time.getMinutes();

  let seconds = time.getSeconds() < 10 ? "0" + time.getSeconds() : time.getSeconds();

  let hour = hours < 10 ? "0" + hours : hours;

  let type = time.getHours() < 12 ? "AM" : "PM";

  let date = time.getDate();

  let month = time.getMonth() + 1;

  let year = time.getFullYear();

  let day = time.getDay() == 1 ? "Monday" : time.getDay() == 2 ? "Tuesday" : time.getDay() == 3 ? "Wednesday" : time.getDay() == 4 ? "Thursday" : time.getDay() == 5 ? "Friday" : time.getDay() == 6 ? "Saturday" : "Sunday";

  document.querySelector("#day").innerHTML = day;

  document.querySelector("#date").innerHTML = date;

  document.querySelector("#month").innerHTML = month;

  document.querySelector("#year").innerHTML = year;

  document.querySelector(".hours").innerHTML = hour;

  document.querySelector(".minutes").innerHTML = minutes;

  document.querySelector(".seconds").innerHTML = seconds;

  document.querySelector(".ampm").innerHTML = type;

}

times();

setInterval(times, 1000);





//-----------------------------------------Banner-slider------------------------------------------//

let sliderarr = [
  "./assets/img/bg-1.jpg",
  "./assets/img/bg-2.jpg",
  "./assets/img/bg-3.jpg",
  "./assets/img/bg-4.jpg",
  "./assets/img/bg-5.jpg"
]


let banner = document.querySelector('.Banner');



let bannerindex = 0;

setInterval(() => {
  if (bannerindex == sliderarr.length - 1) {
    bannerindex = 0;
  }
  else {
    bannerindex++
  }
  banner.style.background = `url(${sliderarr[bannerindex]}) no-repeat center center/cover`;
}, 5000)


//=-------------------------------------------about-section-----------------------------------------//

let about = document.querySelector('.about-contant');

about.addEventListener('click', (button) => {

  if (button.target.id === 'read-more') {

    about.innerHTML = `
      <h3>What makes Me Special ?</h3>
      <p>Hi, I’m a Full-Stack Developer who loves creating complete web solutions.<strong> I specialize in both front-end and back-end development, focusing on clean code, performance, and great user experience.</strong> I’m always eager to learn new tools and build impactful digital products.</p>

      <ul>
        <li>1. Professional</li>
        <li>2. Confident & Friendly</li>
        <li>3. Tech-Focused</li>
        <li>4. Short & Minimal</li>
        <li>5. Creative</li>
        <li>6. Developer-Focused</li>
      </ul>

      <button id="read-less">Read Less</button>
    `;
  }

  if (button.target.id === 'read-less') {

    about.innerHTML = `
      <h3>What makes Me Special  ?</h3>
      <p>Hi, I’m a Full-Stack Developer who loves creating complete web solutions.<strong> I specialize in both front-end and back-end development, focusing on clean code, performance, and great user experience.</strong> I’m always eager to learn new tools and build impactful digital products.</p>
      <button id="read-more">Read More</button>
    `;
  }

});

//---------------------------------FaQ------------------------//

let faqArr = [
  {
    question: "What services do you offer?",
    answer: "I provide web design, front-end development, responsive websites, and UI/UX design."
  },
  {
    question: "What technologies do you work with?",
    answer: "HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, and modern frameworks."
  },
  {
    question: "Can you create a responsive website?",
    answer: "Yes, all websites are mobile, tablet, and desktop friendly."
  },
  {
    question: "Do you redesign existing websites?",
    answer: "Yes, I redesign and optimize existing websites."
  },
  {
    question: "How long does a project take?",
    answer: "A basic portfolio website takes around 3–7 days."
  }
];

let index = null;

let faq = document.querySelector(".sectionfaq");

function faqs() {
  let questions = '';
  faqArr.forEach((itams, i) => {
    questions += `
                    <div class="faq">
          <div class="space" onclick="opens(${i})">
              <h2>${itams.question}</h2>
                ${index == i ? '<i class="fa-solid fa-minus"></i>' : '<i class="fa-solid fa-plus"></i>'}
        </div >
              <p class=" ${index == i ? "" : "close"}">${itams.answer}</p>
        </div>
        `
  })
  faq.innerHTML = questions
}

let opens = (indexof) => {

  if (index == indexof) {
    index = null;
  }
  else {
    index = indexof;
  }

  faqs()

}

faqs()

//-----------------------------------------------enquirepopup------------------------------------------//

let menuenquire = document.querySelector("#enquire1")

let popup = document.querySelector("#enquire")

let form = document.querySelector(".popup")

let overlay = document.querySelector(".overlay")

popup.addEventListener('click', () => {
  overlay.classList.add('active')
  form.classList.add('activepop')
})

menuenquire.addEventListener('click', () => {
  overlay.classList.add('active')
  form.classList.add('activepop')
})

let removepopup = document.querySelector("#remove")

overlay.addEventListener('click', (event) => {
  console.log(event.target.id)
  if (event.target.id == 'overlay') {
    overlay.classList.remove('active')
    form.classList.remove('activepop')
  }

})

removepopup.addEventListener('click', () => {
  overlay.classList.remove('active')
  form.classList.remove('activepop')
})



//----------------------------------footer form validation---------------------------------------------//

let validform = document.getElementById('form')

validform.addEventListener('submit', (event) => {

  event.preventDefault()

  let filds = event.target.querySelectorAll('input,textarea')

  filds.forEach((v, i) => {
    if (v.name == 'name' || v.name == 'massage') {

      if (v.value == '') {
        v.nextElementSibling.innerHTML = `Please Fill Your ${v.name}`
      }
      else {
        v.nextElementSibling.innerHTML = ``
      }

    }

    if (v.name == 'email') {

      if (v.value == '') {

        v.nextElementSibling.innerHTML = `Please Fill Your Email`

      }
      if (v.value !== '') {

        if (!v.value.endsWith('@gmail.com')) {

          v.nextElementSibling.innerHTML = `Please Fill Valid Email `

        }
        else {
          v.nextElementSibling.innerHTML = ``
        }
      }
    }

    if (v.name == 'mobilenumber') {

      if (v.value == '') {
        v.nextElementSibling.innerHTML = `Please Fill Your Mobile Number `
      }
      if (v.value !== '') {

        if (v.value.length == 10) {

          let a = v.value.split("")

          let b = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

          let c = []

          for (let i = 0; i < a.length; i++) {
            for (let j = 0; j < b.length; j++) {
              if (a[i] == b[j]) {
                c[c.length] = a[i]
              }
            }
          }
          if (a.length == c.length) {

            v.nextElementSibling.innerHTML = ``

          }
          else {

            v.nextElementSibling.innerHTML = `Please Enter 10 Digits/Numbers Only`


          }

        }
        else {
          v.nextElementSibling.innerHTML = `Please Enter 10 Digit Mobile Number`
        }
      }

    }

  })

})

//--------------------------------------------header form validation----------------------------------------//

let headervalidform = document.getElementById('enquireform')

headervalidform.addEventListener('submit', (event) => {

  event.preventDefault()

  let filds = event.target.querySelectorAll('input,textarea')

  filds.forEach((v, i) => {
    if (v.name == 'name' || v.name == 'massage') {

      if (v.value == '') {
        v.nextElementSibling.innerHTML = `Please Fill Your ${v.name}`
      }
      else {
        v.nextElementSibling.innerHTML = ``
      }

    }

    if (v.name == 'email') {

      if (v.value == '') {

        v.nextElementSibling.innerHTML = `Please Fill Your Email`

      }
      if (v.value !== '') {

        if (!v.value.endsWith('@gmail.com')) {

          v.nextElementSibling.innerHTML = `Please Fill Valid Email `

        }
        else {
          v.nextElementSibling.innerHTML = ``
        }
      }
    }

    if (v.name == 'mobilenumber') {

      if (v.value == '') {
        v.nextElementSibling.innerHTML = `Please Fill Your Mobile Number `
      }
      if (v.value !== '') {

        if (v.value.length == 10) {

          let a = v.value.split("")

          let b = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]

          let c = []

          for (let i = 0; i < a.length; i++) {
            for (let j = 0; j < b.length; j++) {
              if (a[i] == b[j]) {
                c[c.length] = a[i]
              }
            }
          }
          if (a.length == c.length) {

            v.nextElementSibling.innerHTML = ``

          }
          else {

            v.nextElementSibling.innerHTML = `Please Enter 10 Digits/Numbers Only`


          }

        }
        else {
          v.nextElementSibling.innerHTML = `Please Enter 10 Digit Mobile Number`
        }
      }

    }

  })

})



//------------------------------tabing------------------------------------------//

let tab = document.querySelector('#project');

tab.addEventListener('click', (button) => {

  if (button.target.id === 'myntra') {
    document.getElementsByClassName('projectdetalis')[0].innerHTML = `
      <div class="projectdetails">
        <h3>Description</h3>
        <p>A responsive Myntra clone website with product listing, modern layout, and shopping UI.</p>

        <div class="detalis">
          <div class="left">
            <h3>Key Features</h3>
            <ul>
              <li>1. Product cards</li>
              <li>2. Navbar and banner section</li>
              <li>3. Responsive design</li>
              <li>4. Modern ecommerce UI</li>
            </ul>
          </div>

          <div class="right">
            <h3>Tech Stack</h3>
            <ul>
              <li>1. HTML</li>
              <li>2. CSS</li>
              <li>3. JavaScript</li>
            </ul>
          </div>
        </div>

        <a href="YOUR_GITHUB_LINK_HERE" target="_blank">
          <button class="github-btn">
            <i class="fa-brands fa-github"></i> GitHub
          </button>
        </a>
      </div>
    `;
  }

  if (button.target.id === 'figma') {
    document.getElementsByClassName('projectdetalis')[0].innerHTML = `
      <div class="projectdetails">
        <h3>Description</h3>
        <p>A clean and modern UI design created in Figma for website/app layout planning.</p>

        <div class="detalis">
          <div class="left">
            <h3>Key Features</h3>
            <ul>
              <li>1. Modern UI design</li>
              <li>2. Clean layout</li>
              <li>3. Proper color combination</li>
              <li>4. User-friendly interface</li>
            </ul>
          </div>

          <div class="right">
            <h3>Tool Used</h3>
            <ul>
              <li>1. Figma</li>
              <li>2. UI Design</li>
              <li>3. Wireframing</li>
            </ul>
          </div>
        </div>

        <a href="YOUR_FIGMA_LINK_HERE" target="_blank">
          <button class="github-btn">
            <i class="fa-brands fa-figma"></i> View Design
          </button>
        </a>
      </div>
    `;
  }

  if (button.target.id === 'ecommerce') {
    document.getElementsByClassName('projectdetalis')[0].innerHTML = `
      <div class="projectdetails">
        <h3>Description</h3>
        <p>A React based ecommerce website with product pages, cart functionality, checkout flow, and API integration.</p>

        <div class="detalis">
          <div class="left">
            <h3>Key Features</h3>
            <ul>
              <li>1. Product listing</li>
              <li>2. Add to cart</li>
              <li>3. Checkout page</li>
              <li>4. API integration</li>
            </ul>
          </div>

          <div class="right">
            <h3>Tech Stack</h3>
            <ul>
              <li>1. React</li>
              <li>2. JavaScript</li>
              <li>3. CSS / Tailwind</li>
              <li>4. API</li>
            </ul>
          </div>
        </div>

        <a href="github.com/dadhichjyoti94-png" target="_blank">
          <button class="github-btn">
            <i class="fa-brands fa-github"></i> GitHub
          </button>
        </a>
      </div>
    `;
  }

});


//--------------------------------------search------------------------------------------------//
let search = document.getElementById('search');

search.addEventListener('click', () => {

  document.getElementsByClassName('searchbar')[0].classList.toggle('active');

})

let home = document.getElementById('home')

home.addEventListener('click', () => {
  document.getElementsByClassName('searchbar')[0].classList.remove("active")
})

let reset = document.getElementById('reset');


reset.addEventListener('click', () => {
  let input = document.getElementById('searchbar');
  input.value = "";
})
