function calculateEMI() {
    var p = document.getElementById("principalAmount").value;
    var r = document.getElementById("interestRate").value;
    var R = (r/100)/12;
    var N = document.getElementById("tenure").value;
    var emi = (p * R * Math.pow((1+R),N)/(Math.pow((1+R),N)-1)).toFixed(2);
    document.getElementById("result").innerHTMl = "EMI is Rs."+emi;
    return false;
}