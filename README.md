#1 for post ==> i have to mention the method
#2 add an object (fetch option) after the url of the fetch
#3 inside the objece must mention methid "post"
#4 mention the headers => which is an object itself
#5 in the headers object mention content-type and the value will be 
application/json to inform the server that i sending json data
#6 add body to the fetch option
#7 value of the body will be the data that i want to send to  the server
#8 make sure that i use JSON.stringify to convert the data into  json string