import $ from 'jquery';
import waypoints from "../../../../node_modules/waypoints/lib/noframework.waypoints";

class RevealOnScroll{
    constructor(els, offset="60%"){
        this.itemsToReveal = els;
        this.offsetPercentages = offset;
        this.hideInitially();
        this.createWayPoints();
    }

    hideInitially(){
        this.itemsToReveal.addClass("reveal-item");
    }

    createWayPoints(){
        let that = this;
        this.itemsToReveal.each(function(){
            var currentItem = this;
            new Waypoint({
                element: currentItem,
                handler: function(){
                    $(currentItem).addClass("reveal-item__is-visible");
                },
                offset: that.offsetPercentages
            });
        });
    }
}

export default RevealOnScroll;