// GET USER FROM LOCAL STORAGE

const user = JSON.parse(

    localStorage.getItem("user")
);


// CHECK USER

if(!user){

    window.location.href = "login.html";
}


// DISPLAY USER INFO

document.getElementById("welcomeMessage")

.innerText = `Hello ${user.name} ❤️`;


document.getElementById("userName")

.innerText = `Name: ${user.name}`;


document.getElementById("userEmail")

.innerText = `Email: ${user.email}`;


document.getElementById("userBirthday")

.innerText = `Birthday: ${user.birthday}`;



// DISPLAY PROFILE IMAGE

document.getElementById("profilePic")

.src = `http://localhost:5000/uploads/${user.profileImage}`;


// ================= SHOW NOTIFICATION =================

function showNotification(message){

    const notification =

    document.getElementById(

        "notificationBox"
    );


    notification.innerText = message;

    notification.classList.add("show");


    setTimeout(() => {

        notification.classList.remove("show");

    }, 5000);
}

// ================= AI BIRTHDAY WISHES =================

function generateBirthdayWish(name){

    const wishes = [

        `Happy Birthday ${name} ❤️
May your life be filled with happiness, peace and endless blessings.`,

        `Wishing you joy, success and long life ${name} 🎉
May all your dreams come true.`,

        `Happy Birthday ${name} 🎂
May today bring laughter, love and unforgettable memories.`,

        `${name} ❤️
May your new age bring greatness, good health and beautiful moments.`,

        `Happy Birthday ${name} 🎉
Keep shining and inspiring the family with your amazing energy.`
    ];


    const randomWish = wishes[

        Math.floor(

            Math.random() * wishes.length
        )
    ];


    return randomWish;
}

// ================= BIRTHDAY CHECK =================

// GET TODAY

const today = new Date();


// FORMAT TODAY

const todayMonthDay =

(today.getMonth() + 1) + "-" +

today.getDate();


// FORMAT USER BIRTHDAY

const birthdayDate = new Date(user.birthday);

const userMonthDay =

(birthdayDate.getMonth() + 1) + "-" +

birthdayDate.getDate();


// CHECK IF TODAY IS BIRTHDAY

if(todayMonthDay === userMonthDay){

    document.getElementById("birthdayCard")

    .style.display = "block";


    document.getElementById("birthdayText")

    .innerText =

    `Happy Birthday ${user.name} ❤️🎉`;

    startConfetti();

    showNotification(

    `🎉 Today is ${user.name}'s Birthday!`
);

document.getElementById("aiWish")

.innerText = generateBirthdayWish(

    user.name
);
}


// ================= CONFETTI EFFECT =================

function startConfetti(){

    const canvas = document.getElementById(

        "confettiCanvas"
    );

    const ctx = canvas.getContext("2d");

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;


    const confetti = [];


    for(let i = 0; i < 150; i++){

        confetti.push({

            x: Math.random() * canvas.width,

            y: Math.random() * canvas.height,

            r: Math.random() * 6 + 2,

            d: Math.random() * 150,

            color: `hsl(${Math.random() * 360}, 100%, 50%)`,

            tilt: Math.random() * 10 - 10
        });
    }


    function draw(){

        ctx.clearRect(

            0,
            0,
            canvas.width,
            canvas.height
        );


        for(let i = 0; i < confetti.length; i++){

            let c = confetti[i];

            ctx.beginPath();

            ctx.lineWidth = c.r;

            ctx.strokeStyle = c.color;

            ctx.moveTo(c.x + c.tilt, c.y);

            ctx.lineTo(

                c.x + c.tilt + c.r,

                c.y + c.tilt
            );

            ctx.stroke();
        }


        update();
    }


    function update(){

        for(let i = 0; i < confetti.length; i++){

            let c = confetti[i];

            c.y += Math.cos(c.d) + 2;

            c.x += Math.sin(c.d);


            if(c.y > canvas.height){

                c.y = -10;

                c.x = Math.random() * canvas.width;
            }
        }
    }


    function animate(){

        draw();

        requestAnimationFrame(animate);
    }


    animate();
}

// LOGOUT BUTTON

document.getElementById("logoutBtn")

.addEventListener("click", () => {

    localStorage.removeItem("user");

    window.location.href = "login.html";
});

// ================= CREATE POST =================

const postForm = document.getElementById(

    "postForm"
);


if(postForm){

    postForm.addEventListener(

        "submit",

        async (e) => {

            e.preventDefault();


            const caption = document.getElementById(

                "caption"
            ).value;


            const image = document.getElementById(

                "postImage"
            ).files[0];


            const formData = new FormData();

            formData.append(

                "userName",

                user.name
            );

            formData.append(

                "caption",

                caption
            );

            formData.append(

                "image",

                image
            );


            try{

                const response = await fetch(

                    "http://localhost:5000/api/posts/create",

                    {

                        method:"POST",

                        body:formData
                    }
                );


                const data = await response.json();

                alert(data.message);


                loadPosts();

                postForm.reset();

            }catch(error){

                console.log(error);

                alert("Post Failed");
            }
        }
    );
}

// ================= LOAD POSTS =================

async function loadPosts(){

    try{

        const response = await fetch(

            "http://localhost:5000/api/posts"
        );


        const posts = await response.json();


        const postsContainer =

        document.getElementById(

            "postsContainer"
        );


        postsContainer.innerHTML = "";


        posts.forEach(post => {

            postsContainer.innerHTML += `

                <div class="post-card">

                    <h3>

                        ❤️ ${post.userName}

                    </h3>

                    <p>

                        ${post.caption}

                    </p>

                    <img

                        src="http://localhost:5000/uploads/${post.image}"

                    >

                </div>
            `;
        });

    }catch(error){

        console.log(error);
    }
}


// LOAD POSTS WHEN PAGE OPENS

loadPosts();