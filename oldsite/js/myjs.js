 // JavaScript Document
$(document).ready(function(){
	cssInitter();
	scrollToAnchor();
	myFader();
	myNewWindow();
	
	$(".button").hover(
	   function(){
       		$(this).fadeTo(1,.6,function(){$(this).fadeTo("normal", 1.0);});
	   },
	   function(){});
 setInterval( "btnBlinker()", 3000 );
	
});//ready end



function cssInitter(){
	/* $("#site_logo").css("top",-200); */
	$("#header").css("marginBottom","440px");
	$("#add").css("display","none");
	$("#fb").css("display","none");
	$("#mainImageArea").css("height","0");
	$("#mainImage").css("display","none");
	//$("#mainContent").css("display","none");
	//$("#access").css("visibility","hidden");
	//$("#regularMenu").css("display","none");
	//$("#gmenu2").css("display","none");
	//$(".aboutColmn").css("display","none");
	$("body").css("height","2000px");//コンテンツ非表示時の領域確保forスクロールバー問題
	$("#footer").css("display","none");
	
}

function btnBlinker(){
	$(".blinker").fadeTo(1,.6,function(){$(this).fadeTo("normal", 1.0);});
}

function myNewWindow()
{
var w = ( screen.width-720 ) / 2;
var h = ( screen.height-850 ) / 2;
$(".newWindow")
  .click(function()
  {
	var $url = this.href;
	window.open($url, "", 'width=720,height=850,scrollbars=yes,location=no,status=no' +",left="+w+",top="+h); return false; 
  }
 
);}

function  myFader(){
	siteLogoMover(),mainImageMover(); 	
}


function siteLogoMover(){
		/*
$("#site_logo").css("display","block");
		$("#site_logo").stop().animate({top:'-10px'}, {duration:2000, easing:"easeInOutQuad"});
*/
		setTimeout(function(){
			$("#add").fadeIn(1000);
			$("#fb").fadeIn(1000);
		},5000);
}



function mainImageMover(){
	
	setTimeout(function(){
		$("#header").css("marginBottom","0px");
		
		$("#mainImageArea").stop().animate( {height:'550px'}, {duration:1000, easing:"easeInOutQuad"});
	    
	    $("#mainImage").fadeIn(1000, function() {
	  		$("#mainContent").fadeIn(1000);
	  		$(".otherColmn").css("display","block");
	  		$(".aboutColmn").css("display","block");
	  		$("#access").css("visibility","visible");
	  		$("body").css("height","auto");
	  		$("#footer").css("display","block");
		});
		
	},2000);
}



function scrollToAnchor() {
	$("a[href*=#]").click(function() {
		var target = this.hash;
		var offset = $(target).offset().top;
		if (offset > $(document).height()-$(window).height()) {
			offset = $(document).height()-$(window).height();
		}
		$("html, body").stop().animate({scrollTop:offset}, {duration:1600, easing:"easeInOutQuart"});
		return false;
	});
	
}










