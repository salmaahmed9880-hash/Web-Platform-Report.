function welcome() {
  document.getElementById("msg").innerHTML = "أهلا بكم في صفحتي  ";
}

function changecolor() {
  document.body.style.backgroundColor = "lightyellow";
}

function hige() {
  var x = document.getElementById("last");
  if (x.style.display == "none") {
x.style.display = "block";
  } else {
x.style.display = "none";   
}  
}