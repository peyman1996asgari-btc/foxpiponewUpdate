/* FOXPIPO — application settings (version + feature switches)
   file: config/app.config.js
   Change a flag to true/false to switch a whole feature on or off. */
FP.version='0.17.1';
FP.build='2026-12-06';
FP.config.app={
  developer:'bitpey',
  flags:{
    hero3d:true,        // 3D gold-ingot stage at the top of the home page (js/effects/hero3d.js)
    splash:true,        // app-opening video (js/effects/splash.js)
    menuEffects:true,   // fox clips when the menu is flicked (js/effects/menu-cubes.js)
    cubeClips:true,     // fox clip when a menu cube is tapped
    aurora:true,        // animated aurora background behind the header + hero (css/aurora.css, js/effects/particles.js)
    particles:true      // 3D particle network canvas (js/effects/particles.js); auto-off with reduced motion / low-end devices
  }
};

FP.mod('config/app.config.js');
