// java time

// make table



function makeTable(){
// row numaber  14_javascript_3.pdf
    var mCol = Number(document.getElementById("mCol").value);
    var maxCol = Number(document.getElementById("maxCol").value);
    var mRow = Number(document.getElementById("mRow").value);
    var maxRow = Number(document.getElementById("maxRow").value);
// gatheringh varibael
    var errorStuff  = document.getElementById("error");
    var tableStuff = document.getElementById("table");
// dump the old stuff
    errorStuff.innerHTML = "";
    tableStuff.innerHTML = "";

// table stuff now

    if(isNaN(mCol)||isNaN(maxCol)||isNaN(mRow)||isNaN(maxRow)){
        errorStuff.innerHTML = "Put A Number In Every Box";
        return;  // dont make a table if there aint no number
    }

    if(mCol >maxCol || mRow > maxRow){
        errorStuff.innerHTML = " Dont make the min > the max please "
        return;  // error handlign
    }

    if (mCol < -50 || maxCol >50 || mRow <-50 || maxRow > 50){
        errorStuff.innerHTML = " Please be reasonable and keep it between -50 and 50 "
        return;  // ''
    }

    var tableHTML= "<table>";  // make it as a strangg, looking at the mozilla table seems they did a simmilar thng with making it a text

    tableHTML += "<thead><tr>"; // make the top row
    tableHTML += "<th></th>"; // keep the top left empty like in exmaple

    for(var i = mCol ; i <= maxCol; i++){    // iterate through the colloumns apppeading new ones
        tableHTML +="<th>" + i + "</th>";
    }
    tableHTML += "</tr></thead>";

    // simmilar thing with the body , iterate row by row

    tableHTML +="<tbody>";

    for (var j = mRow; j <= maxRow; j++){
        tableHTML += "<tr>";
        tableHTML += "<th>" + j +"</th>";   // same thing w/ the rows

        for(var i = mCol; i <= maxCol; i++){
            tableHTML += "<td>" + (i*j)+ "</td>";  // the diagnols / multiplication bit
        }

        tableHTML +="</tr>";
    }

    tableHTML += "</tbody>";

    tableHTML += "</table>";

    tableStuff.innerHTML = tableHTML;


    var tabAmnt = $("#tabs ul li").length +1;    // +1 since we start at 0
    var whichTab = "tab-" + tabAmnt;
    var name = mCol + ":" + maxCol + " * " + mRow + " : " + maxRow;
    // organizue and append tabs
    $("#tabs ul").append('<li><a href="#'+whichTab+'">'+name+'</a></li>');
    $("#tabs").append('<div id="'+whichTab+'">'+tableHTML+'</div>');
    $("#tabs").tabs("refresh");
    $("#tabs").tabs("option","active",tabAmnt -1);

}

        // literally just converting my functions to wokr with the validate stuff in the plughn
$(document).ready(function() {

    /// tab section below, gotta be after we make a table cause you know, it wont work if you dont, dont ask how i foudn that out
    $("#tabs").tabs();

    $("#TableStuff").validate({
        rules: {
            mCol : { required: true, number : true, min:-50, max :50},
            mRow : { required: true, number : true, min:-50, max :50},
            maxRow : { required: true, number : true, min:-50, max :50 },
            maxCol : { required: true, number : true, min:-50, max :50 }
        },
        messages : {    // ngl i fucked up the spacing a bit here og
            mRow : { required: "Please put a number here", min: "Needs to be >=-50", max: "Needs to be <= 50"},
            mCol : { required: "Please put a number here", min: "Needs to be >=-50", max: "Needs to be <= 50"},
            maxRow : { required: "Please put a number here", min: "Needs to be >=-50", max: "Needs to be <= 50" },
            maxCol : { required: "Please put a number here", min: "Needs to be >=-50", max: "Needs to be <= 50" }
        },

        submitHandler : function (form){
            makeTable();   // only run it if it passes the rules O_O
            return false;
        }
    });
});

// adding slider stuff belowwwwww

// way i figured the values is just to pretty much set them to the max and min of the vals im allowing so they will always be the right size

$("#mColSlider").slider({    // setting slider stuff here, pretty much copy and paste and switch vals for the divs i made earleir
    min: -50,
    max: 50,
    value: 0,
    slide: function(event, ui){
        $("#mColVal").text(ui.value);
        $("#mCol").text(ui.value);
    }
})
$("#maxColSlider").slider({    // setting slider stuff here, pretty much copy and paste and switch vals for the divs i made earleir
    min: -50,
    max: 50,
    value: 0,
    slide: function(event, ui){
        $("#maxColVal").text(ui.value);
        $("#maxCol").text(ui.value);
    }
})
$("#mRowSlider").slider({    // setting slider stuff here, pretty much copy and paste and switch vals for the divs i made earleir
    min: -50,
    max: 50,
    value: 0,
    slide: function(event, ui){
        $("#mRowVal").text(ui.value);
        $("#mRow").text(ui.value);
    }
})
$("#maxRowSlider").slider({    // setting slider stuff here, pretty much copy and paste and switch vals for the divs i made earleir
    min: -50,
    max: 50,
    value: 0,
    slide: function(event, ui){
        $("#maxRowVal").text(ui.value);
        $("#maxRow").text(ui.value);
    }
})


