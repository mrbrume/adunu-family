console.log("ADUNU FAMILY APP RUNNING ❤️");


// ================= REGISTER FORM =================

const registerForm = document.getElementById("registerForm");


if(registerForm){

    registerForm.addEventListener("submit", async (e) => {

        e.preventDefault();


        // GET INPUT VALUES

        const name = document.getElementById("name").value;

        const email = document.getElementById("email").value;

        const birthday = document.getElementById("birthday").value;

        const password = document.getElementById("password").value;

        const profileImage = document.getElementById("profileImage").files[0];


        // CREATE FORMDATA

        const formData = new FormData();

        formData.append("name", name);

        formData.append("email", email);

        formData.append("birthday", birthday);

        formData.append("password", password);

        formData.append("profileImage", profileImage);


        try{

            const response = await fetch(

                "http://localhost:5000/api/auth/register",

                {

                    method: "POST",

                    body: formData
                }
            );


            const data = await response.json();

            alert(data.message);

            console.log(data);


            // SAVE USER

            localStorage.setItem(

                "user",

                JSON.stringify(data.user)
            );


            // REDIRECT TO DASHBOARD

            window.location.href = "dashboard.html";


        }catch(error){

            console.log(error);

            alert("Something went wrong");
        }

    });
}




// ================= LOGIN FORM =================

const loginForm = document.getElementById("loginForm");


if(loginForm){

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();


        const email = document.getElementById("loginEmail").value;

        const password = document.getElementById("loginPassword").value;


        try{

            const response = await fetch(

                "http://localhost:5000/api/auth/login",

                {

                    method: "POST",

                    headers:{

                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({

                        email,
                        password
                    })
                }
            );


            const data = await response.json();

            alert(data.message);

            console.log(data);


            // SAVE USER

            localStorage.setItem(

                "user",

                JSON.stringify(data.user)
            );


            // REDIRECT TO DASHBOARD

            window.location.href = "dashboard.html";


        }catch(error){

            console.log(error);

            alert("Login Failed");
        }

    });
}