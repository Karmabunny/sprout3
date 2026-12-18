$(function() {

    // Submit button - disable on click
    $('form').on('submit', function(){
        $('input[type=submit]:not(.no-disable),button[type=submit]:not(.no-disable)', this).each(function() {
            $(this).attr('disabled', 'disabled');
        });
    });

    // Hack to copy name,value pair from <input|button type="submit"> into hidden input
    // This prevents loss of the name,value pair on form submit (due to the disable on click code above)
    $('input[type=submit]:not(.no-disable),button[type=submit]:not(.no-disable)').on('click', function() {
        if ($(this).attr('name')) {
            var $input = $('<input type="hidden">');
            $input.attr('name', $(this).attr('name'));
            $input.attr('value', $(this).attr('value'));
            $(this).closest('form').append($input);
        }
    });

    // Error class on inputs before a field-error
    $('span.field-error').each(function() {
        $(this).parent().find('input,select,textarea').addClass('field-error');
        $(this).parent().next('td.field-info').prepend(this);
    });


    $('input[title]').each(function() {
        // on focus - make text empty if it is set to emptytext
        $(this).on('focus', function() {
            if ($(this).attr('value') == $(this).attr('title')) {
                $(this).attr('value', '').removeClass('placeholder-text');
            }
        });

        // on blur - make text emptytext if it is empty
        $(this).on('blur', function() {
            if ($(this).attr('value') == '') {
                $(this).attr('value', $(this).attr('title')).addClass('placeholder-text');
            }
        });

        // run the blur event
        $(this).trigger('blur');
    });

    // on submit - make text empty if it is set to emptytext
    $('input[title]').closest('form').on('submit', function() {
        $(this).find('input[title]').each(function() {
            if ($(this).attr('value') == $(this).attr('title')) {
                $(this).attr('value', '');
            }
        });
    });

    // Refine bar
    $(".refine-advanced-button").on('click', function(){
        $(this).siblings(".refine-list").toggleClass("refine-list-advanced-visible");
        $(this).toggleClass("icon-keyboard_arrow_up icon-keyboard_arrow_down");
    });

    // Basic Magnific Popup
    if (jQuery().magnificPopup) {
        $('.mp-img-popup').magnificPopup({
            type: 'image'
        });
        $('.mp-iframe-popup').magnificPopup({
            type: 'iframe'
        });
        $('.mp-ajax-popup').magnificPopup({
            type: 'ajax',
            closeOnBgClick: false,
        });
    }

    initExpandos($('body'), true);
});


/**
* Load a JavaScript or CSS file, but only if it's not currently loaded
*
* @param string tag A full HTML tag to load, either a <script> tag or a <link> tag
**/
function dynamicNeedsLoader(tag)
{
    console && console.log('Dynamic <needs/> loading: ', tag);

    var $tmp = $(tag);

    var $srch = null;
    if (tag.match(/^<script/i)) {
        $srch = $('script[src="' + $tmp.attr('src') + '"]');
    } else if (tag.match(/^<link/i)) {
        $srch = $('link[href="' + $tmp.attr('href') + '"][rel="' + $tmp.attr('rel') + '"]');
    } else {
        return true;
    }

    if ($srch.length == 0) {
        $('head').append($tmp);
    }
}


/**
 * Sanitise helper class
 */
class Sanitise
{
	/**
	 * @description Sanitise given string
	 * @param {string} val
	 * @returns {string}
	 */
	static value(val)
	{
		if (typeof val == 'string') return String(val).replace(/[\u00A0-\u9999<>\&]/g, i => '&#'+i.charCodeAt(0)+';');
		return val;
	}


	/**
	 * @description Sanitise given object
	 * @param {object} obj
	 * @returns {object}
	 */
	static object(obj)
	{
		for (let key in obj)
		{
			if (typeof obj[key] == 'object' && obj[key] !== null)
			{
				obj[key] = Sanitise.object(obj[key]);
			}

			obj[key] = Sanitise.value(obj[key]);
		}

		return obj;
	}
}



/**
 * Initialise expandos
 *
 * @param {jQuery} $container Wrapper for where to apply expandos
 * @param {bool} button Include close button
 * @return {void}
 */
function initExpandos($container, button)
{
    button = button || false;

    // Expando divs
    $container.find('div.expando').each(function()
    {
        var $div = $(this);
        var $expander = $(this).prev('h2,h3');

        if ($expander.length == 0)
        {
            $(this).before('<p><a href="javascript:;">' + ($(this).attr('title') ? $(this).attr('title') : 'More information') + '</a></p>');
            $expander = $(this).prev().find('a');
        }

        if ($expander.is('a'))
        {
            $expander.addClass('expando-opener-link');
            $expander.parent().addClass('expando-opener-para');

            $expander.on('click', function()
            {
                $div.toggle();
                $div.toggleClass('expanded');
                $expander.toggle();
                $expander.toggleClass('expanded');
                $expander.parent().toggleClass('expanded');
                return false;
            });
        }
        else if ($expander.is('h2,h3'))
        {
            $expander.addClass('expando-opener-heading');
            $expander.css('cursor', 'pointer');

            $expander.on('click', function()
            {
                $div.toggle();
                $div.toggleClass('expanded');
                $expander.toggleClass('expanded');
                return false;
            });
        }

        $div.hide();

        if (button)
        {
            var $close = $('<p><a href="javascript:;">Close</a></p>');
            $close.appendTo($div);
            $close.addClass('expando-closer-para');
            $close.find('a').addClass('expando-closer-link');

            $close.on('click', function()
            {
                $expander.trigger('click');
            });
        }
    });
}
