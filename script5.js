var str="AMazInG"

document.write(str.toLowerCase());
document.write("<br>");
document.write(str.toUpperCase());
document.write("<br>");
document.write(str.startsWith("i"));
document.write("<br>");

var str1='I learnt about methods'
var patt=new RegExp("about");
var test12=patt.test(str1);
document.write(test12);