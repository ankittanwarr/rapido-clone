function form() {
var pickup = document.getElementById("pickup").value
var drop = document.getElementById("drop").value

    if ( pickup === "") {
        alert("Please Enter Pickup Point")
        // document.getElementById("show").innerHTML = "Please Enter Pickup Point"
        return false ;
    }
    if ( drop === "") {
        alert("Please Enter Drop Point")
        // document.getElementById("show").innerHTML = "Please Enter Pickup Point"
        return false ;
    }
}