import $ from 'jquery';
import waypoints from '../../../../node_modules/waypoints/lib/noframework.waypoints';

class DarkHeader{
    constructor(){
        this.siteHeader = $(".header");
        this.headerTriggerElement = $('.large-hero__title');
        this.headerLogo = $(".header__logo");
        this.createWayPoints();
    }

    createWayPoints(){
        let that = this;
        new Waypoint({
            element: that.headerTriggerElement[0],
            handler: function(direction){
                if(direction == "down"){
                    that.siteHeader.addClass("header__dark");
                    that.headerLogo.addClass("header__logo-small");
                }else{
                    that.siteHeader.removeClass("header__dark");
                    that.headerLogo.removeClass("header__logo-small");
                }
            },
            offset: "10%"
        })
    }
}

export default DarkHeader;