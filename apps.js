// 🔹 Firebase config (replace with your actual project values)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://sales-d91b6-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const database = firebase.database();

// Message element
const message = document.getElementById('message');

// -------------------- LOGIN --------------------
const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!username || !password) {
      message.textContent = "Enter username and password!";
      return;
    }

    database.ref('users').orderByChild('username').equalTo(username).once('value')
    .then(snapshot => {
      if (snapshot.exists()) {
        const user = Object.values(snapshot.val())[0];
        if (user.password === password) {
          message.style.color = '#00ff00';
          message.textContent = `Login successful! Welcome ${user.fullname}`;
        } else {
          message.style.color = '#ff3333';
          message.textContent = "Incorrect password!";
        }
      } else {
        message.style.color = '#ff3333';
        message.textContent = "User not found!";
      }
    })
    .catch(err => {
      console.error("Login error:", err);
      message.style.color = '#ff3333';
      message.textContent = "Error connecting to database!";
    });
  });
}

// -------------------- REGISTER --------------------
const registerForm = document.getElementById('register-form');
if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const company = document.getElementById('company').value.trim();
    const fullname = document.getElementById('fullname').value.trim();
    const address = document.getElementById('address').value.trim();
    const contact = document.getElementById('contact').value.trim();
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!company || !fullname || !address || !contact || !username || !password) {
      message.textContent = "All fields are required!";
      return;
    }

    const usersRef = database.ref('users');
    usersRef.orderByChild('username').equalTo(username).once('value')
    .then(snapshot => {
      if (snapshot.exists()) {
        message.style.color = '#ff3333';
        message.textContent = "Username already exists!";
      } else {
        const newUserRef = usersRef.push();
        newUserRef.set({
          company,
          fullname,
          address,
          contact,
          username,
          password
        })
        .then(() => {
          message.style.color = '#00ff00';
          message.textContent = "Registration successful!";
          registerForm.reset();
        })
        .catch(err => {
          console.error("Firebase set error:", err);
          message.style.color = '#ff3333';
          message.textContent = "Error saving data!";
        });
      }
    })
    .catch(err => {
      console.error("Firebase read error:", err);
      message.style.color = '#ff3333';
      message.textContent = "Error connecting to database!";
    });
  });
}
