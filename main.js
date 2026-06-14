particlesJS("particles-js", {
  particles: {
    number: {
      value: 100,
      density: {
        enable: true,
        value_area: 1200
      }
    },

    color: {
      value: "#0fa3d1"
    },

    shape: {
      type: "circle"
    },

    opacity: {
      value: 0.5,
      random: true
    },

    size: {
      value: 5,
      random: true
    },

    line_linked: {
      enable: true,
      distance: 180,
      color: "#0fa3d1",
      opacity: 0.30,
      width: 1
    },

    move: {
      enable: true,
      speed: 0.5,
      direction: "none",
      random: true,
      straight: false,
      out_mode: "out"
    }
  },

  interactivity: {
    detect_on: "canvas",

    events: {
      onhover: {
        enable: false,
      },
      onclick: {
        enable: false
      }
    }
  },

  retina_detect: true
});
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.15
});

document
.querySelectorAll(".hidden")
.forEach(el => observer.observe(el));