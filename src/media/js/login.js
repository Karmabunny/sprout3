// Error animation
$(function(){
    if($(".login-box-content .messages.all-type-error").length){
        $("html").addClass("login-box-error");
    }
});

// Error animation
$(function(){
    $(".login-form").on('submit', function(){
        $("html").addClass("login-box-loading");
        setTimeout(function(){
            $("html").addClass("login-box-loading-spinner");
        }, 400);
    });
});