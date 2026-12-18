/**
* Thumbnail select
**/
$(function() {

    $(".file-thumbs .selection input").on('change', function(){
        $this = $(this);
        if($this.is(":checked")) {
            $this.closest(".thumb").addClass("thumb-selected");
        } else if(!$this.is(":checked")) {
            $this.closest(".thumb").removeClass("thumb-selected");
        }
    });

});
