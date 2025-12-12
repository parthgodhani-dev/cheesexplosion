function footerAlign() {
    $('footer').css('height', 'auto');
    var footerHeight = $('footer').outerHeight();
    $('body').css('padding-bottom', footerHeight);
    $('footer').css('height', footerHeight);
}
$(document).ready(function () {
    footerAlign();
});
$(window).resize(function () {
    footerAlign();
});
const triggers = document.querySelectorAll(".js-confetti");
const defaults = {
    disableForReducedMotion: true
};
function fire(particleRatio, opts) {
    confetti(
        Object.assign({}, defaults, opts, {
            particleCount: Math.floor(300 * particleRatio)
        })
    );
}
function confettiExplosion(origin) {
    fire(0.25, {
        spread: 120,
        startVelocity: 50,
        origin: { x: 0.5, y:0.5 }
    });
    fire(0.2, {
        spread: 260,
        origin: { x: 0.5, y:0.5 }
    });
    fire(0.35, {
        spread: 380,
        decay: 0.91,
        origin: { x: 0.5, y:0.5 }
    });
    fire(0.1, {
        spread: 420,
        startVelocity: 25,
        decay: 0.92,
        origin: { x: 0.5, y:0.5 }
    });
    fire(0.1, {
        spread: 820,
        startVelocity: 45,
        origin: { x: 0.5, y:0.5 }
    });
}
Array.from(triggers).forEach((trigger) => {

 
    trigger.addEventListener("click", () => {
        setTimeout(() => {
        const rect = trigger.getBoundingClientRect();
        const center = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
        };
        const origin = {
            x: center.x / window.innerWidth,
            y: center.y / window.innerHeight
        };
        //   if (sound) {
        //       sound.currentTime = 0;
        //       sound.play();
        //   }
        confettiExplosion(origin);
    }, 2100);
    });


});
// Mouse Cursor Effect
let clientX = -100;
let clientY = -100;
const innerCursor = document.querySelector(".cursor--small");
const initCursor = () => {
    let cin = 1;
    document.addEventListener("mousemove", e => {
        clientX = parseInt(e.clientX) - parseInt(310);
        clientY = e.clientY - parseInt(50);
        if ($(window).width() <= 425) {
            clientX = parseInt(e.clientX) - parseInt(155);
            clientY = e.clientY - parseInt(25);

        }
    });
    const render = () => {
        innerCursor.style.transform = `translate(${clientX}px, ${clientY}px)`;
        requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
};
initCursor();
$(document).ready(function () {
  small = "./images/Paw-click.png";
  big = "./images/tigerhand.png";

  if ($(window).width() <= 425) {
    small = "./images/mobile_hand.png";
    big = "./images/mobile_hand.png";
  }
  $(".colbox")
    .mousedown(function () {
      $(".cursor--small").css("background-image", "url(" + small + ")");
    })
    .mouseup(function () {
      $(".cursor--small").css("background-image", "url(" + big + ")");
      $("#btn-open").removeAttr("disabled");
      $(".colbox").removeClass("card-selected");
      $(this).addClass("card-selected");
      window.scrollTo({
        left: 0,
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    });
  /*900 seconds countdown */

  // Prize images list
  const prizeImages = [
    "/images/img_prize.png",
    "/images/img_prize_awesome_foursome.png",
    "/images/img_prize_banana_kaya.png",
    "/images/img_prize_coke.png",
    "/images/img_prize_meals3.png",
    "/images/img_prize_onion_ring.png",
    "/images/img_prize_reg_pizza.png",
  ];

  function begin() {
    let sImg = $(".card-selected").data();
    $("#simg").attr("src", sImg.img);
    $("#CongratulationsText").html("");

    // ---- TEMP DUMMY DATA (because AJAX removed) ----
    let data = {
      description: "Congratulations! You won a reward!",
      image: "dummy.png",
    };

    // ---- RANDOM IMAGE ----
    const randomImg =
      prizeImages[Math.floor(Math.random() * prizeImages.length)];

    $("#giftImg").attr("src", randomImg);

    // ---- Set text ----
    $("#CongratulationsText").html(data.description);

    // ---- Show modal ----
    $("#goodiesModal").modal({
      show: true,
      keyboard: false,
      backdrop: "static",
    });

    // ---- Hide animation ----
    $("#card-anim").hide();

    console.log("Random Image:", randomImg);
  }

  $("#btn-open").click(begin);
});

if(window.location.href == 'http://66.42.53.70/game'){
    function keydown(e) { 
        if ((e.which || e.keyCode) == 116 || ((e.which || e.keyCode) == 82 && ctrlKeyDown)) {
            // Pressing F5 or Ctrl+R
            e.preventDefault();
        } else if ((e.which || e.keyCode) == 17) {
            // Pressing  only Ctrl
            ctrlKeyDown = true;
        }
    };
    function keyup(e){
        // Key up Ctrl
        if ((e.which || e.keyCode) == 17) 
            ctrlKeyDown = false;
    };
}
function callTimer(t, ip, imgurl, gifttime, type) {
    var ctrlKeyDown = false;
    
    $('.removePointer').removeAttr('id');
    $('.removeCursor').removeClass('cursor');
    $('.removeCursor').removeClass('cursor--small'); 
    window.timing = t;
    $('#timing').html(window.timing);
    $('#begin').prop('disabled', true);
    window.myTimer = setInterval(function () {
        --window.timing;
        minutes = parseInt(window.timing / 60, 10)
        seconds = parseInt(window.timing % 60, 10);
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;
        $('#timing').html(minutes + ":" + seconds);
        if (window.timing === 0) {
            clearInterval(myTimer);
            gotoskip(ip);
            $("#goodiesModal").modal('hide');
            $('#begin').prop('disabled', false);
        }
        $.ajax({
            url: "./storeUserip",
            type: 'POST',
            dataType: 'JSON',
            data: {
                ip: ip,
                imgId: imgurl,
                giftTime: gifttime,
                timing: window.timing,
                type: type
            },
            success: function (data) {
            }
        });
        type = 2;
    }, 1000);
}
