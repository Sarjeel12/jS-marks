var totalMarks = 500
var sindhi = +prompt("Sindhi Marks")
var english = +prompt("English Marks")
var urdu = +prompt("Urdu Marks")
var maths = +prompt("Maths Marks")
var science = +prompt("Sciene Marks")
var obt = sindhi + english + urdu + maths + science;
alert("Your total marks " + obt + " Out of 500")

var percentage = (obt / totalMarks) * 100
alert("Your Percentage is " + percentage + "%")

if(percentage >= 40) {
    alert("Result: Pass")
}
else{
    alert("Result: Fail")
}

if (percentage >= 80 && percentage <= 100) {
    alert("Grade: A1")
}
else if (percentage >= 70 && percentage < 80) {
    alert("Grade: A")
}
else if (percentage >= 60 && percentage < 70) {
    alert("Grade: B")
}
else if (percentage >= 50 && percentage < 60) {
    alert("Grade: C")
}
else if (percentage >= 40 && percentage < 50) {
    alert ("Grade: D")
}