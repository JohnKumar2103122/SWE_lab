
  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
  import { getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-auth.js";
 

  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyAzjBRZ2RanFcq0taMF2L4Dok-XysBS_j4",
    authDomain: "signiin-6b3c0.firebaseapp.com",
    projectId: "signiin-6b3c0",
    storageBucket: "signiin-6b3c0.firebasestorage.app",
    messagingSenderId: "175554187824",
    appId: "1:175554187824:web:9cc6426fa3b5969ed153f5"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const form = document.getElementById("SignUpForm");
  const form1=document.getElementById("SigninForm");
  if(form1){
  
  form1.addEventListener('submit', function(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
 
  signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      //document.getElementById("error-message").textContent = "Account created successfully!";
      window.location.href="http://127.0.0.1:5000";
    })
    .catch((error) => {
      document.getElementById("error-message").textContent = error.message;
    });
});
} 
else{

 
form.addEventListener('submit', function(event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  

  createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      document.getElementById("error-message").textContent = "Account created successfully!";
      
    })
    .catch((error) => {
      document.getElementById("error-message").textContent = error.message;
    });
});
}




 
  