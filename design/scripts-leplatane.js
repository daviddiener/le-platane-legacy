// shows the current date in french
function DayDate_fr() {
  function GetDay(intDay){
    var DayArray = new Array("Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi");
    return DayArray[intDay];
  }
  function GetMonth(intMonth){
	var MonthArray = new Array("Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre");
	return MonthArray[intMonth];
      }
      // Show time
      function GetTime()
      {
	var jetzt = new Date();
	var Hrs = jetzt.getHours();
	var Mins = jetzt.getMinutes();
	var HrsAusgabe = ((Hrs < 10) ? "0" + Hrs : Hrs);
	var MinAusgabe = ((Mins < 10) ? "0" + Mins : Mins);
	return HrsAusgabe + ":" + MinAusgabe;
      }
      function getDateStrWithDOW(){
	var today = new Date();
	var year = today.getYear();
	if(year<1000) year+=1900
	var todayStr = GetDay(today.getDay()) + ", ";
	todayStr += today.getDate() + " " + GetMonth(today.getMonth());
	todayStr += " " + year;
	todayStr += ", " + GetTime();
	return todayStr;
      }
      document.write(getDateStrWithDOW());
}

function DayDate_en() {
  function GetDay(intDay){
    var DayArray = new Array("Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday");
    return DayArray[intDay];
  }
  function GetMonth(intMonth){
	var MonthArray = new Array("January", "February", "March", "April", "Mai", "June", "July", "August", "September", "October", "November", "December");
	return MonthArray[intMonth];
      }
      // Show time
      function GetTime()
      {
	var jetzt = new Date();
	var Hrs = jetzt.getHours();
	var Mins = jetzt.getMinutes();
	var HrsAusgabe = ((Hrs < 10) ? "0" + Hrs : Hrs);
	var MinAusgabe = ((Mins < 10) ? "0" + Mins : Mins);
	return HrsAusgabe + ":" + MinAusgabe;
      }
      function getDateStrWithDOW(){
	var today = new Date();
	var year = today.getYear();
	if(year<1000) year+=1900
	var todayStr = GetDay(today.getDay()) + ", ";
	todayStr += today.getDate() + " " + GetMonth(today.getMonth());
	todayStr += " " + year;
	todayStr += ", " + GetTime();
	return todayStr;
      }
      document.write(getDateStrWithDOW());
}
