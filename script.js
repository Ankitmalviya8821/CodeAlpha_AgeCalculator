function calculateAge(){

    let day = parseInt(document.getElementById("day").value);
    let month = parseInt(document.getElementById("month").value);
    let year = parseInt(document.getElementById("year").value);

    let result = document.getElementById("result");

    if(!day || !month || !year){
        result.innerText = "Please fill all fields";
        return;
    }

    let dob = new Date(year, month - 1, day);

    if(
        dob.getFullYear() !== year ||
        dob.getMonth() !== month - 1 ||
        dob.getDate() !== day
    ){
        result.innerText = "Invalid Date";
        return;
    }

    let today = new Date();

    if(dob > today){
        result.innerText = "Future date not allowed";
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if(days < 0){
        months--;
        let lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if(months < 0){
        years--;
        months += 12;
    }

    result.innerText = `Your Age: ${years} Years, ${months} Months, ${days} Days`;
}