/**
 * Project: Pre-Dinner Prep Simulation
 * Description: JavaScript logic for embedding or interacting with Unity WebGL build and interface elements.
 * Author: Dominique Thomas (github.com/dominique-thomas)
 * Usage: Publicly accessible for demonstration and educational reference. Viewing is permitted; reuse, modification, or redistribution requires prior written permission.
 */
$(document).ready(function () {
    
    $("#helpModal").on("hidden.bs.modal", function () {
        var video = $("#helpVideo").get(0); 
        if (video) {
          video.pause();
          video.currentTime = 0; 
        }
      });
});
