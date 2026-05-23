//////////// Simple Alert

function simalert()
{
    let Simple = document.getElementById("search").value;
    
    if (Simple==="")
    {
        alert("Please Enter Your Name");
        return;
    }
    alert(Simple)
}


//////////// Print Name
function printname()
{
    let myName=document.getElementById("search").value;
    if (myName==="")
    {
        alert("Please Enter Your Name");
        return;
    }
    document.getElementById("output").innerHTML=myName;
}


//////////////// Print All Cities

let cities = ['Faisalabad','karachi','Islamabad', 'Multan','Sheikhupura','Lahore','Quetta'];
    

    function printCities()
    {
        // clears the output element
        document.getElementById("output").innerHTML="";
        // loops through all the cities in the cities array

    for(i=0;i<cities.length;i++ )
            {
            let num = i+1;

            // appends current city name with its index to the output element
            document.getElementById("output").innerHTML+=num+')'+cities[i]+'<br>'   
        }
    }
    


    ///////////////////// Add Cities

function addcity()
{
    let city=document.getElementById('search').value;
    
    if(!city)
    {
        alert("Please type your City")
        return;
       }

   let cit = Number(city)

   if(cit)
   {
       alert("Please type your correct city ")
       return;
      }

        cities.push(city)
    document.getElementById("output").innerHTML='<span style="color:green; font-size:20px;">"' + city + '"</span>has been added in list.';    
   
}

///////////////////// generate table

function gentable()
{
    let number=document.getElementById('search').value;
    
    let num = number.toString(number)


    if(!number)
    {
        alert("Please enter a number");
        return;
    }
    else if (isNaN(num))
    {
        alert('Please enter a valid number')
        return
    }
    
    else
    {}
     
    document.getElementById('output').innerHTML=" ";
for(  let index=1;index<=10;index++ )
{

    document.getElementById('output').innerHTML +=number + " * " + index +" = "+number * index + "<br>";    
}
}

//  Clear Buttons

function clearBtnOne() {
    document.getElementById('search').value = "";
}


function clearBtnTwo()  {
    document.getElementById('output').innerHTML = "";
}

 






    