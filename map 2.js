
  
  //states

$(document).ready(function(){
    $(".hide").hide();
    
    $(".marker-jharkand").mousemove(function(){
        $(".hide").hide();
        $(".jharkand-txt").toggle();
    })
    
    $(".marker-jammu_and_kashmir").mousemove(function(){
        $(".hide").hide();
        $(".jammu_and_kashmir-txt").toggle();
    })
    
    $(".marker-punjab").mousemove(function(){
        $(".hide").hide();
        $(".punjab-txt").toggle();
    })
    
    $(".marker-himachal_pradesh").mousemove(function(){
        $(".hide").hide();
        $(".himachal_pradesh-txt").toggle();
    })

    $(".marker-uttarakhand").mousemove(function(){
        $(".hide").hide();
        $(".uttarakhand-txt").toggle();
    })

    $(".marker-haryana").mousemove(function(){
        $(".hide").hide();
        $(".haryana-txt").toggle();
    })

    $(".marker-rajasthan").mousemove(function(){
        $(".hide").hide();
        $(".rajasthan-txt").toggle();
    })

    $(".marker-madhya_pradesh").mousemove(function(){
        $(".hide").hide();
        $(".madhya_pradesh-txt").toggle();
    })

    $(".marker-gujarat").mousemove(function(){
        $(".hide").hide();
        $(".gujarat-txt").toggle();
    })

    $(".marker-chhattisghar").mousemove(function(){
        $(".hide").hide();
        $(".chhattisghar-txt").toggle();
    })

    $(".marker-maharashtra").mousemove(function(){
        $(".hide").hide();
        $(".maharashtra-txt").toggle();
    })

    $(".marker-telangana").mousemove(function(){
        $(".hide").hide();
        $(".telangana-txt").toggle();
    })

    $(".marker-odisha").mousemove(function(){
        $(".hide").hide();
        $(".odisha-txt").toggle();
    })

    $(".marker-bihar").mousemove(function(){
        $(".hide").hide();
        $(".bihar-txt").toggle();
    })

    $(".marker-west_bengal").mousemove(function(){
        $(".hide").hide();
        $(".west_bengal-txt").toggle();
    })

    $(".marker-bangladesh").mousemove(function(){
        $(".hide").hide();
        $(".bangladesh-txt").toggle();
    })

    $(".marker-andhra_pradesh").mousemove(function(){
        $(".hide").hide();
        $(".andhra_pradesh-txt").toggle();
    })

    $(".marker-karnataka").mousemove(function(){
        $(".hide").hide();
        $(".karnataka-txt").toggle();
    })

    $(".marker-kerala").mousemove(function(){
        $(".hide").hide();
        $(".kerala-txt").toggle();
    })

    $(".marker-tamil_nadu").mousemove(function(){
        $(".hide").hide();
        $(".tamil_nadu-txt").toggle();
    })

    $(".marker-goa").mousemove(function(){
        $(".hide").hide();
        $(".goa-txt").toggle();
    })

    $(".marker-assam").mousemove(function(){
        $(".hide").hide();
        $(".assam-txt").toggle();
    })

    $(".marker-meghalaya").mousemove(function(){
        $(".hide").hide();
        $(".meghalaya-txt").toggle();
    })

    $(".marker-nepal").mousemove(function(){
        $(".hide").hide();
        $(".nepal-txt").toggle();
    })

    $(".marker-manipur").mousemove(function(){
        $(".hide").hide();
        $(".manipur-txt").toggle();
    })

    $(".marker-tripura").mousemove(function(){
        $(".hide").hide();
        $(".tripura-txt").toggle();
    })

    $(".marker-mizoram").mousemove(function(){
        $(".hide").hide();
        $(".mizoram-txt").toggle();
    })

    $(".marker-nagaland").mousemove(function(){
        $(".hide").hide();
        $(".nagaland-txt").toggle();
    })

    $(".marker-arunachal_pradesh").mousemove(function(){
        $(".hide").hide();
        $(".arunachal_pradesh-txt").toggle();
    })

    $(".marker-sikkim").mousemove(function(){
        $(".hide").hide();
        $(".sikkim-txt").toggle();
    })

    $(".marker-new_delhi").mousemove(function(){
        $(".hide").hide();
        $(".new_delhi-txt").toggle();
    })

    $(".marker-uttar_pradesh").mousemove(function(){
        $(".hide").hide();
        $(".uttar_pradesh-txt").toggle();
    })

    $(".marker-lahshadeep").mousemove(function(){
        $(".hide").hide();
        $(".lahshadeep-txt").toggle();
    })

    $(".marker-andaman_and_nikcobar").mousemove(function(){
        $(".hide").hide();
        $(".andaman_and_nikcobar-txt").toggle();
    })

    $(".marker-maldives").mousemove(function(){
        $(".hide").hide();
        $(".maldives-txt").toggle();
    })


   })  

//    responsive 
// $(document).ready(function() {
//     $(".cl").hover(function () {
//       const stateClass = $(this).attr("class").split(' ').find(c => c.startsWith("marker-")).replace("marker-", "");
//       $(".popup").hide(); // hide all
//       $(`[data-state='${stateClass}']`).show(); // show relevant
//     });
//   });
  

// new
  function showPopup(event, name, imgSrc) {
    const popup = document.getElementById("popup");
  
    popup.style.left = event.pageX + 20 + "px";
    popup.style.top = event.pageY - 50 + "px";
  
    popup.querySelector(".popup-name").textContent = name;
    popup.querySelector(".popup-img").src = imgSrc;
  
    popup.style.display = "block";
  }
  
  window.addEventListener("click", function (e) {
    if (!e.target.closest("area")) {
      document.getElementById("popup").style.display = "none";
    }
  });

// navbar

function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("show");
  }


