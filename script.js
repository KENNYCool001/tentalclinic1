


let bookBtn = document.getElementById('bookBtn');


bookBtn.addEventListener('click', function(e) {
    e.preventDefault();
let appointmentType = document.getElementById("appointmentType").value;
let followUp= document.getElementById("followUp").value;
let dentist = document.getElementById("dentist").value;

if (appointmentType === "") {
    alert("Please select an appointment type before you proceed.");
    return; 
}

if (followUp === "") {
    alert("Please select whether this is a new appointment or a follow-up.");
    return; 
}

if(dentist==''){
    alert("You must select a dentist for your appointment.”.");
    return; 
}





    let fullName = document.getElementById('inputFullname').value;
    let email = document.getElementById('inputEmail').value;
    let phone = document.getElementById('inputPhoneNumber').value;
    let age = document.getElementById('inputAge').value;
    let inputTime = document.getElementById('inputTime');
    let ageValue = parseInt(inputAge.value);
 

    let date = document.getElementById('inputDate').value;
    let time = document.getElementById('time');
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let phoneRegex = /^0\d{10}$/;





    let validate = {
        fullName: false, email: false, phone: false, age: false, date: false, time: false,
    }
    if (inputFullname.value == ''|| inputFullname.value==null){
       inputFullname.nextElementSibling.innerText = "Full Name is required";
        validate.fullName = false;
    } else{
        inputFullname.nextElementSibling.innerText = "";
        validate.fullName = true;
    }

    if (inputPhoneNumber.value == ''|| inputPhoneNumber.value==null){
        inputPhoneNumber.nextElementSibling.innerText = "Phone Number is required";
        validate.phone = false;

    }  else if (!phoneRegex.test(inputPhoneNumber.value)){
        inputPhoneNumber.nextElementSibling.innerText = "Invalid phone number";
        validate.phone = false;
    } else{
        inputPhoneNumber.nextElementSibling.innerText = "";
        validate.phone = true;
    } 
      


    if (inputEmail.value == ''|| inputEmail.value==null){
        inputEmail.nextElementSibling.innerText = "Email is required";
        validate.email = false;
    } else if (!emailRegex.test(inputEmail.value)){
        inputEmail.nextElementSibling.innerText = "Invalid email ";
        validate.email = false;
    } else{
        inputEmail.nextElementSibling.innerText = "";
        validate.email = true;
        
    }if (inputAge.value === '' || inputAge.value === null) {
    inputAge.nextElementSibling.innerText = "Age is required";
    validate.age = false;
} else if (ageValue < 18) {
    inputAge.nextElementSibling.innerText = "You are a minor (not allowed)";
    validate.age = false;
} else {
    inputAge.nextElementSibling.innerText = "";
    validate.age = true;
}
  

    let workingDayes = new Date(date);
    let day = workingDayes.getDay();    
    if (date == ''|| date==null){
        inputDate.nextElementSibling.innerText = "Date is required";
        validate.date = false;
    } else if (day === 0 || day === 6){
        inputDate.nextElementSibling.innerText = "We are closed on weekends. Please select a weekday.";
        validate.date = false;
    } else{
        inputDate.nextElementSibling.innerText = "";
        validate.date = true;
    }   
    if (inputTime.value === '' || inputTime.value === null) {
    inputTime.nextElementSibling.innerText = "Time is required";
    validate.time = false;
} else {
    inputTime.nextElementSibling.innerText = "";
    validate.time = true;
}

    let isvalidated;
    isvalidated = Object.values(validate).every(value => value === true);

    if (!isvalidated) {
        return;
    } else {
    }
    
    alert("Appointment booked successfully!");

     let summaryDiv = document.getElementById("summary");
    summaryDiv.style.display = "block";

    summaryDiv.innerHTML = `
        <h3>Appointment Summary</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Appointment Type:</strong> ${appointmentType}</p>
        <p><strong>Status:</strong> ${followUp}</p>
        <p><strong>Dentist:</strong> ${dentist}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
      
    `;

});

