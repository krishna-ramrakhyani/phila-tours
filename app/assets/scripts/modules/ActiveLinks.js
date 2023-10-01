import $ from 'jquery';
import waypoints from '../../../../node_modules/waypoints/lib/noframework.waypoints';

class ActiveLinks{
    constructor(){
        this.pageSections = $(".page-section");
        this.headerLinks = $(".menu-list a");
        this.createWayPoints();
    }

    createWayPoints(){
        let that = this;

        this.pageSections.each(function(){
            let currePageSection = this;

            new Waypoint({
                element: currePageSection,
                handler: function(direction){
                    if(direction == "down"){
                        let matchingHeaderLink = currePageSection.getAttribute("data-matching-link");
                        that.headerLinks.removeClass("is-active");
                        $(matchingHeaderLink).addClass("is-active");
                    }
                },
                offset: "10%"
            });

            new Waypoint({
                element: currePageSection,
                handler: function(direction){
                    if(direction == "up"){
                        let matchingHeaderLink = currePageSection.getAttribute("data-matching-link");
                        that.headerLinks.removeClass("is-active");
                        $(matchingHeaderLink).addClass("is-active");
                    }
                },
                offset: "-50%"
            });

        })
    }
}

export default ActiveLinks;