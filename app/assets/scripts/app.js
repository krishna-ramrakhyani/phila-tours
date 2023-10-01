import "../styles/style.css";
import $ from 'jquery';
import "lazysizes";
import MobileHeader from "./modules/MobileHeader";
import RevealOnScroll from "./modules/RevealOnScroll";
import SmoothScroll from "./modules/SmoothScroll";
import DarkHeader from "./modules/DarkHeader";
import ActiveLinks from "./modules/ActiveLinks";
if(module.hot){
    module.hot.accept()
}

let mobileHeader = new MobileHeader();

new RevealOnScroll($(".feature-item"), "70%");
new RevealOnScroll($(".testimonial"), "40%");

new SmoothScroll();

new DarkHeader();
new ActiveLinks();